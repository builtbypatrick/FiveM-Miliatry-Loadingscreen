// Music Player State
let currentSongIndex = 0;
let isPlaying = false;
let audio = null;
let volume = CONFIG.defaultVolume;

// DOM Elements
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const volumeSlider = document.getElementById('volumeSlider');
const volumeIcon = document.getElementById('volumeIcon');
const loadingBar = document.getElementById('loadingBar');
const loadingPercentage = document.getElementById('loadingPercentage');
const loadingTip = document.getElementById('loadingTip');
const serverName = document.getElementById('serverName');
const serverTagline = document.getElementById('serverTagline');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initServerInfo();
    initAudio();
    initEventListeners();
    initLoadingScreen();
    initDate();
});

// Server Info
function initServerInfo() {
    serverName.textContent = CONFIG.serverName;
    serverTagline.textContent = CONFIG.serverTagline;
}

// Audio Initialization
function initAudio() {
    audio = new Audio();
    audio.volume = volume;
    loadSong(currentSongIndex);
    
    audio.addEventListener('ended', () => {
        nextSong();
    });
    
    audio.addEventListener('error', () => {
        console.log('Audio error - checking next song...');
        nextSong();
    });
}

// Load Song
function loadSong(index) {
    if (index >= 0 && index < CONFIG.songs.length) {
        currentSongIndex = index;
        audio.src = CONFIG.songs[index].file;
    }
}

// Play/Pause
function togglePlay() {
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
        playBtn.innerHTML = '&#9654;';
        playBtn.classList.remove('playing');
    } else {
        audio.play().catch(e => {
            console.log('Play error:', e);
        });
        isPlaying = true;
        playBtn.innerHTML = '&#9646;&#9646;';
        playBtn.classList.add('playing');
    }
}

// Next Song
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % CONFIG.songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) {
        audio.play().catch(e => console.log('Play error:', e));
    }
}

// Previous Song
function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + CONFIG.songs.length) % CONFIG.songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) {
        audio.play().catch(e => console.log('Play error:', e));
    }
}

// Volume Control
function setVolume(value) {
    volume = value / 100;
    audio.volume = volume;
    volumeSlider.value = value;
    updateVolumeIcon(value);
}

// Volume Icon
function updateVolumeIcon(value) {
    if (value == 0) {
        volumeIcon.innerHTML = '&#128264;';
    } else if (value < 33) {
        volumeIcon.innerHTML = '&#128265;';
    } else if (value < 66) {
        volumeIcon.innerHTML = '&#128266;';
    } else {
        volumeIcon.innerHTML = '&#128266;';
    }
}

// Toggle Mute
function toggleMute() {
    if (audio.volume > 0) {
        audio._previousVolume = audio.volume;
        setVolume(0);
    } else {
        setVolume((audio._previousVolume || 0.5) * 100);
    }
}

// Event Listeners
function initEventListeners() {
    playBtn.addEventListener('click', togglePlay);
    nextBtn.addEventListener('click', nextSong);
    prevBtn.addEventListener('click', prevSong);
    volumeSlider.addEventListener('input', (e) => setVolume(e.target.value));
    volumeIcon.addEventListener('click', toggleMute);
    
    // Keyboard Controls
    document.addEventListener('keydown', (e) => {
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                togglePlay();
                break;
            case 'ArrowRight':
                nextSong();
                break;
            case 'ArrowLeft':
                prevSong();
                break;
            case 'ArrowUp':
                e.preventDefault();
                setVolume(Math.min(100, parseInt(volumeSlider.value) + 5));
                break;
            case 'ArrowDown':
                e.preventDefault();
                setVolume(Math.max(0, parseInt(volumeSlider.value) - 5));
                break;
            case 'KeyM':
                toggleMute();
                break;
        }
    });
}

// Loading Screen
function initLoadingScreen() {
    let progress = 0;
    const loadingTips = CONFIG.loadingTips;
    let tipIndex = 0;
    
    // Update tip
    function updateTip() {
        loadingTip.textContent = loadingTips[tipIndex];
        tipIndex = (tipIndex + 1) % loadingTips.length;
    }
    
    // Progress interval
    const progressInterval = setInterval(() => {
        if (progress < 100) {
            progress += Math.random() * 3;
            if (progress > 100) progress = 100;
            
            loadingBar.style.width = progress + '%';
            loadingPercentage.textContent = Math.floor(progress) + '%';
            
            if (progress % 10 < 3) {
                updateTip();
            }
        } else {
            clearInterval(progressInterval);
            loadingTip.textContent = 'Bereit zum Einsatz!';
            
            // Notify FiveM that loading is complete
            if (typeof GetParentResourceName !== 'undefined') {
                fetch('https://' + GetParentResourceName() + '/loadFinished', {
                    method: 'POST'
                });
            }
        }
    }, 100);
}

// Date Display
function initDate() {
    const dateElement = document.getElementById('currentDate');
    const now = new Date();
    const options = { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    dateElement.textContent = now.toLocaleDateString('de-DE', options);
}

// FiveM Integration
window.addEventListener('message', (event) => {
    const data = event.data;
    
    if (data.type === 'updatePlayerCount') {
        document.getElementById('playerCount').textContent = 'Spieler: ' + data.count + '/64';
    }
    
    if (data.type === 'updateLoadingProgress') {
        loadingBar.style.width = data.progress + '%';
        loadingPercentage.textContent = Math.floor(data.progress) + '%';
    }
    
    if (data.type === 'updateTip') {
        loadingTip.textContent = data.tip;
    }
});
