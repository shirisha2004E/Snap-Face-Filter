document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('camera');
    const canvas = document.getElementById('canvas');
    const captureBtn = document.getElementById('capture-btn');
    const retakeBtn = document.getElementById('retake-btn');
    const saveForm = document.getElementById('save-form');
    const imageInput = document.getElementById('image-input');
    let stream = null;
    let photoData = null;

    // Start camera
    async function startCamera() {
        try {
            stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                    facingMode: 'user'
                },
                audio: false
            });
            video.srcObject = stream;
        } catch (err) {
            console.error("Error accessing camera:", err);
            alert("Could not access the camera. Please check permissions.");
        }
    }

    // Capture photo
    function capturePhoto() {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Show canvas (photo) and hide video
        video.style.display = 'none';
        canvas.style.display = 'block';
        
        // Convert to blob and prepare for upload
        canvas.toBlob(function(blob) {
            photoData = blob;
            const file = new File([blob], 'capture.jpg', { type: 'image/jpeg' });
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(file);
            imageInput.files = dataTransfer.files;
        }, 'image/jpeg', 0.95);
        
        // Show save and retake buttons
        captureBtn.style.display = 'none';
        retakeBtn.style.display = 'inline-block';
        saveForm.style.display = 'block';
    }

    // Retake photo
    function retakePhoto() {
        video.style.display = 'block';
        canvas.style.display = 'none';
        captureBtn.style.display = 'inline-block';
        retakeBtn.style.display = 'none';
        saveForm.style.display = 'none';
    }

    // Event listeners
    captureBtn.addEventListener('click', capturePhoto);
    retakeBtn.addEventListener('click', retakePhoto);

    // Clean up camera stream when leaving page
    window.addEventListener('beforeunload', function() {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
    });

    // Initialize camera
    startCamera();
});