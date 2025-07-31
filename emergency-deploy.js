// Force deployment with timestamp
const timestamp = Date.now();
console.log(`Emergency deployment: ${timestamp}`);

// Video implementation for immediate deployment
window.addEventListener('DOMContentLoaded', function() {
  console.log('Emergency video loader active');
  
  // Find the main container
  const main = document.querySelector('main') || document.body;
  
  // Create video background
  const videoContainer = document.createElement('div');
  videoContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
  `;
  
  const video = document.createElement('video');
  video.style.cssText = `
    width: 100%;
    height: 100%;
    object-fit: cover;
  `;
  video.autoplay = true;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  
  const source = document.createElement('source');
  source.src = '/hero-video.mp4';
  source.type = 'video/mp4';
  
  video.appendChild(source);
  videoContainer.appendChild(video);
  
  // Insert at the beginning of body
  document.body.insertBefore(videoContainer, document.body.firstChild);
  
  console.log('Emergency video injected');
});

export default timestamp;