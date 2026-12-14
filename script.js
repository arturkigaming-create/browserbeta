const urlInput = document.getElementById('urlInput');
const homeInput = document.getElementById('homeInput');
const frame = document.getElementById('browserFrame');
const homeScreen = document.getElementById('homeScreen');

function handleKey(e) {
  if (e.key === 'Enter') navigate();
}

function navigate() {
  let query = urlInput.value.trim();
  if (!query) return;

  if (query.startsWith('http://') || query.startsWith('https://') || (query.includes('.') && !query.includes(' '))) {
    if (!query.startsWith('http')) query = 'https://' + query;
    loadURL(query);
  } else {
    window.open('https://google.com' + encodeURIComponent(query), '_blank');
  }
}

function homeSearch() {
  const query = homeInput.value.trim();
  if (!query) return;
  window.open('https://google.com' + encodeURIComponent(query), '_blank');
}

function loadURL(url) {
  urlInput.value = url;
  homeScreen.style.display = 'none';
  frame.style.display = 'block';
  frame.src = url;
}

function goHome() {
  frame.style.display = 'none';
  frame.src = '';
  homeScreen.style.display = 'flex';
  urlInput.value = '';
}

function reloadFrame() {
  if (frame.style.display !== 'none' && frame.src) {
    frame.src = frame.src;
  }
}

function openExternal() {
  const url = urlInput.value.trim();
  if (url && url.startsWith('http')) {
    window.open(url, '_blank');
  }
}
