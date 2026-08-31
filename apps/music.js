// Lesano 95 app: music
window.LesanoApps = window.LesanoApps || [];

window.LesanoApps.push({

        id: "music",
        name: "Music",
        icon: "🎵",
        path: "/music",

    render: ()=>`
        <div class="music-app">
        <h2>Music Player</h2>
        <div class="music-current">
        <b id="musicTitle">No song selected</b>
        <span id="musicArtist" class="small">Choose a track below.</span>
        <input id="musicSeek" class="seek" type="range" min="0" max="100" value="0">
        </div>
        <div class="music-controls">
        <button data-mprev>◀</button>
        <button data-mplay>▶</button>
        <button data-mnext>▶</button>
        <label class="small">Volume <input class="volume" data-volume type="range" min="0" max="1" step=".01" value=".8">
        </label>
        </div>
        <div class="music-list" id="musicList">
        <div class="small">Loading music.json...</div>
        </div>
        <audio id="audio" preload="metadata">
        </audio>
        </div>
    `
});
