const songs = [
    {
        title: "Dream Vibes",
        artist: "DJ Alpha",
        src: "songs/song1.mp3",
        cover: "images/song1.jpg"
    },
    {
        title: "Night Drive",
        artist: "Synth Wave",
        src: "songs/song2.mp3",
        cover: "images/song2.jpg"
    },
    {
        title: "Chill Beats",
        artist: "LoFi Pro",
        src: "songs/song3.mp3",
        cover: "images/song3.jpg"
    }
];

let songIndex = 0;
let isShuffle = false;
let isRepeat = false;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

loadSong(songIndex);
createPlaylist();

function loadSong(index) {
    const song = songs[index];
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    cover.src = song.cover;
}

function playSong() {
    audio.play();
    playBtn.textContent = "⏸";
}

function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
}

playBtn.addEventListener("click", () => {
    audio.paused ? playSong() : pauseSong();
});

prevBtn.addEventListener("click", () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songIndex);
    playSong();
});

nextBtn.addEventListener("click", nextSong);

function nextSong() {
    if (isShuffle) {
        songIndex = Math.floor(Math.random() * songs.length);
    } else {
        songIndex = (songIndex + 1) % songs.length;
    }
    loadSong(songIndex);
    playSong();
}

// Shuffle toggle
shuffleBtn.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active");
});

// Repeat toggle
repeatBtn.addEventListener("click", () => {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle("active");
});

audio.addEventListener("timeupdate", () => {
    progress.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
});

progressContainer.addEventListener("click", (e) => {
    audio.currentTime =
        (e.offsetX / progressContainer.clientWidth) * audio.duration;
});

volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

// Song end logic
audio.addEventListener("ended", () => {
    if (isRepeat) {
        audio.currentTime = 0;
        playSong();
    } else {
        nextSong();
    }
});

// Playlist
function createPlaylist() {
    songs.forEach((song, index) => {
        const div = document.createElement("div");
        div.textContent = song.title;
        div.onclick = () => {
            songIndex = index;
            loadSong(songIndex);
            playSong();
        };
        playlist.appendChild(div);
    });
}
