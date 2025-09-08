// This script is injected into the web page to manipulate audio/video elements.

// A constant to keep track of the current volume level.
let currentVolume = 1;

// Function to find and apply the new volume to all media elements on the page.
function applyVolume(volume) {
  const mediaElements = document.querySelectorAll('video, audio');
  mediaElements.forEach(element => {
    // Volume can only be between 0.0 and 1.0. We use a gain node for boosting.
    // Let's create an audio context and a gain node to handle the boost.
    if (!element.audioContext) {
      element.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      element.source = element.audioContext.createMediaElementSource(element);
      element.gainNode = element.audioContext.createGain();
      element.source.connect(element.gainNode);
      element.gainNode.connect(element.audioContext.destination);
    }
    
    // Set the gain, with 6 being the max (600%).
    element.gainNode.gain.value = Math.min(volume, 6);
  });
  currentVolume = volume;
}

// Listen for messages from the popup script.
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'setVolume') {
    applyVolume(request.volume);
  } else if (request.action === 'getVolume') {
    // Send the current volume back to the popup.
    sendResponse({ volume: currentVolume });
  }
});

// A MutationObserver to detect new audio/video elements and apply the volume.
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.addedNodes) {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1 && (node.tagName === 'VIDEO' || node.tagName === 'AUDIO')) {
          // New media element found, apply the current volume to it.
          applyVolume(currentVolume);
        }
      });
    }
  });
});

// Start observing the entire document for changes.
observer.observe(document.body, { childList: true, subtree: true });

// Apply the initial volume when the script loads.
applyVolume(currentVolume);
