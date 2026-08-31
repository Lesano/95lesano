// Lesano 95 app: games
window.LesanoApps = window.LesanoApps || [];

window.LesanoApps.push({

        id: "games",
        name: "My Games",
        icon: "🎮",
        path: "/games",

    render: ()=>`
        <h2>Games I Like</h2>
        <div class="item">
        <b>Pokémon Mystery Dungeon: Explorers of Sky</b>
        <small>⭐ Favorite</small>
        </div>
        <div class="item">
        <b>The Legend of Zelda: Breath of the Wild</b>
        <small>🗡️ Adventure</small>
        </div>
        <div class="item">
        <b>Pokémon</b>
        <small>🎒 Always welcome</small>
        </div>
        <div class="item">
        <b>Retro games</b>
        <small>💾 Old hardware has character.</small>
        </div>
    `
});
