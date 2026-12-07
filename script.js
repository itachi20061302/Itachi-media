
console.log("ITACHI MEDIA READY!");

// ==============================
// SONGS
// ==============================

const songs = [
    {
        name: "Егор Крид - Malo",
        file: "Егор%20Крид%20-%20Malo.mp3",
        artist: "Егор Крид",
        image: "Music.jpg"
    }
];

// ==============================
// LANGUAGE SYSTEM
// ==============================

let currentLanguage = "eng";

const translations = {
    tkm: {
        welcome: "ITACHI MEDIA-SA HOŞ GELDIŇIZ",
        hero: "Aýdym • Anime • Kinolar",
        explore: "GÖRKEZ",
        collection: "Biziň ýygyndymyz",
        music: "🎵 ITACHI AÝDYMLAR",
        videos: "📹 ITACHI WIDEOLAR",
        movies: "🎬 ITACHI KINOLAR",
        musicSearch: "Halaýan aýdymyňy gözle...",
        videoSearch: "Wideolaryňy gözle...",
        download: "ÝÜKLE ⬇️",
        musicNotFound: "Aýdym tapylmady!",
        videoNotFound: "Wideo tapylmady!",
        musicFound: "aýdym tapyldy",
        videoFound: "wideo tapyldy",
        play: "DIŇLE ▶"
    },

    uzb: {
        welcome: "ITACHI MEDIA-GA XUSH KELIBSIZ",
        hero: "Musiqa • Anime • Kinolar",
        explore: "KO‘RISH",
        collection: "Bizning to‘plamimiz",
        music: "🎵 ITACHI MUSIQA",
        videos: "📹 ITACHI VIDEOLAR",
        movies: "🎬 ITACHI KINOLAR",
        musicSearch: "Sevimli musiqangizni qidiring...",
        videoSearch: "Videolaringizni qidiring...",
        download: "YUKLAB OLISH ⬇️",
        musicNotFound: "Musiqa topilmadi!",
        videoNotFound: "Video topilmadi!",
        musicFound: "ta musiqa topildi",
        videoFound: "ta video topildi",
        play: "TINGLASH ▶"
    },

    tur: {
        welcome: "ITACHI MEDIA'YA HOŞ GELDİNİZ",
        hero: "Müzik • Anime • Filmler",
        explore: "KEŞFET",
        collection: "Koleksiyonumuz",
        music: "🎵 ITACHI MÜZİK",
        videos: "📹 ITACHI VİDEOLAR",
        movies: "🎬 ITACHI FİLMLER",
        musicSearch: "Sevdiğiniz müziği arayın...",
        videoSearch: "Videolarınızı arayın...",
        download: "İNDİR ⬇️",
        musicNotFound: "Müzik bulunamadı!",
        videoNotFound: "Video bulunamadı!",
        musicFound: "müzik bulundu",
        videoFound: "video bulundu",
        play: "DİNLE ▶"
    },

    rus: {
        welcome: "ДОБРО ПОЖАЛОВАТЬ В ITACHI MEDIA",
        hero: "Музыка • Аниме • Фильмы",
        explore: "СМОТРЕТЬ",
        collection: "Наша коллекция",
        music: "🎵 МУЗЫКА ITACHI",
        videos: "📹 ВИДЕО ITACHI",
        movies: "🎬 ФИЛЬМЫ ITACHI",
        musicSearch: "Найдите любимую музыку...",
        videoSearch: "Найдите свои видео...",
        download: "СКАЧАТЬ ⬇️",
        musicNotFound: "Музыка не найдена!",
        videoNotFound: "Видео не найдено!",
        musicFound: "музыка найдена",
        videoFound: "видео найдено",
        play: "СЛУШАТЬ ▶"
    },

    eng: {
        welcome: "WELCOME TO ITACHI MEDIA",
        hero: "Music • Anime • Movies",
        explore: "EXPLORE NOW",
        collection: "Our Collection",
        music: "🎵 ITACHI MUSIC",
        videos: "📹 ITACHI VIDEOS",
        movies: "🎬 ITACHI MOVIES",
        musicSearch: "Search your favorite music...",
        videoSearch: "Search your videos...",
        download: "DOWNLOAD ⬇️",
        musicNotFound: "Music not found!",
        videoNotFound: "Video not found!",
        musicFound: "music found",
        videoFound: "video found",
        play: "PLAY SONG ▶"
    }
};

// ==============================
// ELEMENTS
// ==============================

const musicSearch = document.getElementById("musicSearch");
const videoSearch = document.getElementById("videoSearch");

const searchMessage = document.getElementById("searchMessage");
const videoSearchMessage = document.getElementById("videoSearchMessage");

const musicList = document.getElementById("musicList");

const playerImage = document.getElementById("playerImage");
const playerSongTitle = document.getElementById("playerSongTitle");
const playerArtist = document.getElementById("playerArtist");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const progressBar = document.getElementById("progressBar");
const volumeBar = document.getElementById("volumeBar");

const currentTimeText = document.getElementById("currentTime");
const durationText = document.getElementById("duration");

// ==============================
// AUDIO
// ==============================

const audio = new Audio();

audio.volume = 1;

let currentSongIndex = 0;

// ==============================
// LANGUAGE MENU
// ==============================

function toggleLanguageMenu() {
    const menu = document.getElementById("languageOptions");
    const arrow = document.getElementById("languageArrow");

    menu.classList.toggle("show");

    arrow.textContent =
        menu.classList.contains("show") ? "▲" : "▼";
}

function selectLanguage(language, name) {
    document.getElementById("selectedLanguage").textContent = name;

    document.getElementById("languageOptions").classList.remove("show");
    document.getElementById("languageArrow").textContent = "▼";

    changeLanguage(language);
}

function changeLanguage(language) {
    const t = translations[language];

    if (!t) return;

    currentLanguage = language;

    document.getElementById("welcomeText").textContent = t.welcome;
    document.getElementById("heroText").textContent = t.hero;
    document.getElementById("exploreBtn").textContent = t.explore;
    document.getElementById("collectionTitle").textContent = t.collection;
    document.getElementById("musicTitle").textContent = t.music;
    document.getElementById("videoTitle").textContent = t.videos;
    document.getElementById("movieTitle").textContent = t.movies;

    musicSearch.placeholder = t.musicSearch;
    videoSearch.placeholder = t.videoSearch;

    document.querySelectorAll(".download-btn").forEach(btn => {
        if (btn.dataset.type === "download") {
            btn.textContent = t.download;
        }

        if (btn.dataset.type === "play") {
            btn.textContent = t.play;
        }
    });

    musicSearch.dispatchEvent(new Event("input"));
    videoSearch.dispatchEvent(new Event("input"));
}

// ==============================
// OPEN SECTIONS
// ==============================

function openMusic() {
    document.getElementById("musicSection").style.display = "block";

    document.getElementById("musicSection").scrollIntoView({
        behavior: "smooth"
    });
}

function openVideos() {
    document.getElementById("videoSection").style.display = "block";

    document.getElementById("videoSection").scrollIntoView({
        behavior: "smooth"
    });
}

function openMovies() {
    document.getElementById("movieSection").style.display = "block";

    document.getElementById("movieSection").scrollIntoView({
        behavior: "smooth"
    });
}

// ==============================
// MUSIC LIST
// ==============================

function showMusicList() {
    musicList.innerHTML = "";

    songs.forEach((song, index) => {
        musicList.innerHTML += `
            <div class="music-card">

                <h3>🎵 ${song.name}</h3>

                <button
                    type="button"
                    class="download-btn"
                    data-type="play"
                    onclick="selectSong(${index})">
                    ${translations[currentLanguage].play}
                </button>

                <button
                    type="button"
                    class="download-btn"
                    data-type="download"
                    onclick="downloadSong(${index})">
                    ${translations[currentLanguage].download}
                </button>

            </div>
        `;
    });
}

showMusicList();

// ==============================
// DOWNLOAD SONG
// ==============================

async function downloadSong(index) {
    const song = songs[index];

    const url = new URL(
        "./" + song.file,
        window.location.href
    );

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("MP3 file not found");
        }

        const blob = await response.blob();

        const blobURL = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = blobURL;
        link.download = song.name + ".mp3";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(blobURL);
        }, 15000);

    } catch (error) {
        console.log("Download error:", error);

        alert("Aýdym ýüklenmedi. Interneti barla.");
    }
}

// ==============================
// LOAD SONG
// ==============================

function loadSong(index, autoPlay = false) {
    if (songs.length === 0) return;

    if (index < 0) {
        index = songs.length - 1;
    }

    if (index >= songs.length) {
        index = 0;
    }

    currentSongIndex = index;

    const song = songs[index];

    audio.src = "./" + song.file;
    audio.load();

    playerSongTitle.textContent = song.name;
    playerArtist.textContent = song.artist;
    playerImage.src = "./" + song.image;

    progressBar.value = 0;
    currentTimeText.textContent = "0:00";
    durationText.textContent = "0:00";

    playBtn.textContent = "▶";

    if (autoPlay) {
        playAudio();
    }
}

// ==============================
// SELECT SONG
// ==============================

function selectSong(index) {
    loadSong(index, true);

    document.querySelector(".music-player").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// ==============================
// PLAY AUDIO
// ==============================

function playAudio() {
    audio.play()
        .then(() => {
            playBtn.textContent = "Ⅱ";
        })
        .catch(error => {
            console.log("Audio error:", error);
            playBtn.textContent = "▶";
            alert("Aýdym açylmady. Interneti we MP3 salgysyny barla.");
        });
}

// ==============================
// PLAY / PAUSE
// ==============================

playBtn.addEventListener("click", function() {
    if (audio.paused) {
        playAudio();
    } else {
        audio.pause();
        playBtn.textContent = "▶";
    }
});

// ==============================
// NEXT / PREVIOUS
// ==============================

nextBtn.addEventListener("click", function() {
    loadSong(currentSongIndex + 1, true);
});

prevBtn.addEventListener("click", function() {
    loadSong(currentSongIndex - 1, true);
});

// ==============================
// AUDIO TIME
// ==============================

audio.addEventListener("loadedmetadata", function() {
    durationText.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", function() {
    if (audio.duration) {
        progressBar.value =
            (audio.currentTime / audio.duration) * 100;
    }

    currentTimeText.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("ended", function() {
    loadSong(currentSongIndex + 1, true);
});

audio.addEventListener("error", function() {
    console.log("MP3 error:", audio.error);
});

// ==============================
// PROGRESS
// ==============================

progressBar.addEventListener("input", function() {
    if (audio.duration) {
        audio.currentTime =
            (progressBar.value / 100) * audio.duration;
    }
});

// ==============================
// VOLUME
// ==============================

volumeBar.addEventListener("input", function() {
    audio.volume = volumeBar.value;
});

// ==============================
// TIME FORMAT
// ==============================

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return min + ":" + String(sec).padStart(2, "0");
}

// ==============================
// MUSIC SEARCH
// ==============================

musicSearch.addEventListener("input", function() {
    const value = this.value.toLowerCase();

    const cards = document.querySelectorAll("#musicList .music-card");

    let found = 0;

    cards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();

        if (name.includes(value)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    const t = translations[currentLanguage];

    if (value === "") {
        searchMessage.textContent = "";
    } else if (found === 0) {
        searchMessage.textContent = t.musicNotFound;
    } else {
        searchMessage.textContent = found + " " + t.musicFound;
    }
});

function clearSearch() {
    musicSearch.value = "";
    musicSearch.dispatchEvent(new Event("input"));
}

// ==============================
// VIDEOS
// ==============================

const videos = [
    "39103.mp4",
    "39106.mp4"
];

const videoList = document.getElementById("videoList");

videos.forEach(video => {
    videoList.innerHTML += `
        <div class="music-card">
            <h3>📹 ${video}</h3>

            <video controls width="100%">
                <source src="videos/${video}" type="video/mp4">
            </video>
        </div>
    `;
});

// ==============================
// VIDEO SEARCH
// ==============================

videoSearch.addEventListener("input", function() {
    const value = this.value.toLowerCase();

    const cards = document.querySelectorAll("#videoList .music-card");

    let found = 0;

    cards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();

        if (name.includes(value)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    const t = translations[currentLanguage];

    if (value === "") {
        videoSearchMessage.textContent = "";
    } else if (found === 0) {
        videoSearchMessage.textContent = t.videoNotFound;
    } else {
        videoSearchMessage.textContent = found + " " + t.videoFound;
    }
});

function clearVideoSearch() {
    videoSearch.value = "";
    videoSearch.dispatchEvent(new Event("input"));
}

// ==============================
// FIRST SONG
// ==============================

if (songs.length > 0) {
    loadSong(0);
}

console.log("ITACHI MEDIA ALL SYSTEMS READY!");
