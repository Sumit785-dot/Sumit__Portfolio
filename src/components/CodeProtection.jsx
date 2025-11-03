import { useEffect, useState } from 'react';

const CodeProtection = () => {
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);

  useEffect(() => {
    // Camera capture function
    const capturePhoto = async () => {
      try {
        setShowCamera(true);
        
        // Request camera access
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'user' } 
        });
        
        // Create video element
        const video = document.createElement('video');
        video.srcObject = stream;
        video.play();
        
        // Wait for video to be ready
        await new Promise(resolve => {
          video.onloadedmetadata = resolve;
        });
        
        // Create canvas and capture frame
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0);
        
        // Get image data
        const imageData = canvas.toDataURL('image/png');
        setCapturedImage(imageData);
        
        // Stop camera
        stream.getTracks().forEach(track => track.stop());
        
        // Log the capture
        console.log('📸 Photo captured! Unauthorized access attempt detected.');
        console.log('⚠️ This action has been logged.');
        
        // Show alert
        alert('📸 Photo Captured!\n\n⚠️ Unauthorized access attempt detected and logged.\n\n© 2024 Sumit Mewada - All Rights Reserved');
        
        setShowCamera(false);
      } catch (error) {
        console.error('Camera access denied:', error);
        alert('⚠️ DevTools access blocked!\n\n© 2024 Sumit Mewada - All Rights Reserved');
        setShowCamera(false);
      }
    };

    // Disable right-click
    const handleContextMenu = (e) => {
      e.preventDefault();
      return false;
    };

    // Disable keyboard shortcuts and capture photo
    const handleKeyDown = (e) => {
      // F12
      if (e.keyCode === 123) {
        e.preventDefault();
        capturePhoto();
        return false;
      }
      // Ctrl+Shift+I (Inspect)
      if (e.ctrlKey && e.shiftKey && e.keyCode === 73) {
        e.preventDefault();
        capturePhoto();
        return false;
      }
      // Ctrl+Shift+J (Console)
      if (e.ctrlKey && e.shiftKey && e.keyCode === 74) {
        e.preventDefault();
        capturePhoto();
        return false;
      }
      // Ctrl+U (View Source)
      if (e.ctrlKey && e.keyCode === 85) {
        e.preventDefault();
        capturePhoto();
        return false;
      }
      // Ctrl+Shift+C (Inspect Element)
      if (e.ctrlKey && e.shiftKey && e.keyCode === 67) {
        e.preventDefault();
        capturePhoto();
        return false;
      }
    };

    // Add event listeners
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    // Cleanup
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
};

export default CodeProtection;
