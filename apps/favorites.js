// Lesano 95 app: favorites
window.LesanoApps = window.LesanoApps || [];

window.LesanoApps.push({

        id: "favorites",
        name: "Favorites",
        icon: "⭐",
        path: "/favorites",

    render: ()=>`
        <h2>Favorites</h2>
        <div class="fav-grid">
        <div>🐆<b>Snow Leopards</b>
        </div>
        <div>🎮<b>Pokémon</b>
        </div>
        <div>🐧<b>Linux</b>
        </div>
        <div>💾<b>Retro Tech</b>
        </div>
        <div>🐍<b>Python</b>
        </div>
        <div>❄️<b>Cold & Snow</b>
        </div>
        </div>
    `
});
