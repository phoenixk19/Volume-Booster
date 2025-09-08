document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('volumeSlider');
  const volumeValueSpan = document.getElementById('volumeValue');
  const resetBtn = document.getElementById('resetBtn');

  // Query for the active tab and then execute the content script.
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs.length === 0) {
      console.error('No active tab found.');
      return;
    }

    const tabId = tabs[0].id;

    // First, inject the content script into the active tab.
    chrome.scripting.executeScript({
      target: { tabId: tabId },
      files: ['content.js']
    }, () => {
      // After injection, send a message to get the current volume.
      chrome.tabs.sendMessage(tabId, { action: 'getVolume' }, (response) => {
        if (chrome.runtime.lastError) {
          // This can happen if the tab is not a valid location for a content script
          console.error(chrome.runtime.lastError.message);
          return;
        }
        if (response && response.volume) {
          const volume = Math.round(response.volume * 100);
          slider.value = volume;
          volumeValueSpan.textContent = `${volume}%`;
        }
      });
    });
  });

  // Listen for changes on the volume slider
  slider.addEventListener('input', () => {
    const volume = slider.value;
    volumeValueSpan.textContent = `${volume}%`;
    
    // Send the new volume value to the content script in the active tab.
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length > 0) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'setVolume', volume: volume / 100 });
      }
    });
  });

  // Handle the reset button click
  resetBtn.addEventListener('click', () => {
    slider.value = 100;
    volumeValueSpan.textContent = '100%';
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length > 0) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'setVolume', volume: 1 });
      }
    });
  });
});
