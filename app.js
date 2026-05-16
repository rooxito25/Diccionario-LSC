import { dictionaryData } from './data.js';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const resultsList = document.getElementById('resultsList');
const mainVideo = document.getElementById('mainVideo');
const selectedWordTitle = document.getElementById('selectedWordTitle');
const playPauseBtn = document.getElementById('playPauseBtn');
const progressBar = document.getElementById('progressBar');
const progressFilled = document.getElementById('progressFilled');
const videoTime = document.getElementById('videoTime');
const volumeSlider = document.getElementById('volumeSlider');
const loopBtn = document.getElementById('loopBtn');
const playOverlay = document.getElementById('playOverlay');

// Initialization
let currentWord = null;

// Search Logic
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (query.length < 2) {
        resultsList.innerHTML = '<div class="text-gray-500 italic p-4 text-center">Escribe al menos 2 letras...</div>';
        return;
    }

    const filtered = dictionaryData.filter(item => 
        item.word.toLowerCase().includes(query)
    ).slice(0, 50); // Limit to 50 results for performance

    renderResults(filtered);
});

function renderResults(results) {
    if (results.length === 0) {
        resultsList.innerHTML = '<div class="text-gray-500 italic p-4 text-center">No se encontraron resultados.</div>';
        return;
    }

    resultsList.innerHTML = results.map(item => `
        <button class="w-full text-left p-4 rounded-xl hover:bg-white/10 border border-transparent hover:border-white/20 transition-all group" 
                data-file="${item.file}" data-word="${item.word}">
            <div class="flex items-center justify-between">
                <span class="font-medium group-hover:text-[#008BC2]">${item.word}</span>
                <svg class="w-4 h-4 opacity-0 group-hover:opacity-100 text-[#00BD2F] transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
            </div>
        </button>
    `).join('');

    // Add click events to result buttons
    resultsList.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            const file = btn.getAttribute('data-file');
            const word = btn.getAttribute('data-word');
            selectWord(word, file);
        });
    });
}

function selectWord(word, file) {
    currentWord = word;
    selectedWordTitle.innerText = word;
    selectedWordTitle.classList.add('animate-pulse');
    setTimeout(() => selectedWordTitle.classList.remove('animate-pulse'), 1000);

    // Load video
    mainVideo.src = `LSC_videos/${file}`;
    mainVideo.load();
    mainVideo.play();
    updatePlayPauseIcon(true);
}

// Video Player Controls
function updatePlayPauseIcon(isPlaying) {
    playPauseBtn.innerHTML = isPlaying 
        ? '<svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>'
        : '<svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.333-5.89a1.5 1.5 0 000-2.538L6.3 2.841z"></path></svg>';
}

playPauseBtn.addEventListener('click', () => {
    if (mainVideo.paused) {
        mainVideo.play();
    } else {
        mainVideo.pause();
    }
});

// Toggle play/pause on video click
mainVideo.addEventListener('click', () => {
    if (mainVideo.paused) {
        mainVideo.play();
    } else {
        mainVideo.pause();
    }
});

// Sync icons with video state
mainVideo.addEventListener('play', () => {
    updatePlayPauseIcon(true);
    playOverlay.style.opacity = '0';
    playOverlay.style.pointerEvents = 'none';
});

mainVideo.addEventListener('pause', () => {
    updatePlayPauseIcon(false);
    playOverlay.style.opacity = '1';
    playOverlay.style.pointerEvents = 'auto';
});

playOverlay.addEventListener('click', () => {
    mainVideo.play();
});

mainVideo.addEventListener('ended', () => {
    if (!mainVideo.loop) {
        updatePlayPauseIcon(false);
        playOverlay.style.opacity = '1';
        playOverlay.style.pointerEvents = 'auto';
    }
});

mainVideo.addEventListener('timeupdate', () => {
    const percent = (mainVideo.currentTime / mainVideo.duration) * 100;
    progressFilled.style.width = `${percent}%`;
    
    // Update time display
    const current = formatTime(mainVideo.currentTime);
    const duration = formatTime(mainVideo.duration || 0);
    videoTime.innerText = `${current} / ${duration}`;
});

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

progressBar.addEventListener('click', (e) => {
    const progressTime = (e.offsetX / progressBar.offsetWidth) * mainVideo.duration;
    mainVideo.currentTime = progressTime;
});

volumeSlider.addEventListener('input', (e) => {
    mainVideo.volume = e.target.value;
});

loopBtn.addEventListener('click', () => {
    mainVideo.loop = !mainVideo.loop;
    if (mainVideo.loop) {
        loopBtn.classList.remove('text-gray-400');
        loopBtn.classList.add('text-[#00BD2F]', 'bg-white/10');
    } else {
        loopBtn.classList.remove('text-[#00BD2F]', 'bg-white/10');
        loopBtn.classList.add('text-gray-400');
    }
});

// Smooth scroll for results
resultsList.addEventListener('wheel', (e) => {
    resultsList.scrollTop += e.deltaY;
});

console.log('App initialized with', dictionaryData.length, 'words.');
