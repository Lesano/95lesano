// Lesano 95 app: explorer
window.LesanoApps = window.LesanoApps || [];

window.LesanoApps.push({

        id: "explorer",
        name: "Internet Explorer",
        icon: "🌐",
        path: "/internet-explorer",

    render: ()=>`
        <div class="browser">
        <div class="browser-toolbar">
        <button data-back title="Back">←</button>
        <button data-forward title="Forward">→</button>
        <button data-reload title="Reload">↻</button>
        <button data-home title="Home">🏠</button>
        <div class="address">
        <input id="address" value="https://lesano.pp.ua">
        <button data-go>Go</button>
        </div>
        </div>
        <div class="browser-bookmarks">
        <button data-url="https://lesano.pp.ua">Portfolio</button>
        <button data-url="https://github.com/LesanoTsuki">GitHub</button>
        <button data-url="https://t.me/lesano_tsuki">Telegram</button>
        <button data-url="https://discord.com">Discord</button>
        </div>
        <div class="browser-view" id="browserView">
        <div class="browser-home">
        <h2>Internet Explorer</h2>
        <p>Type a website address above and press <b>Go</b>.</p>
        <p class="small">Some websites do not allow themselves to be displayed inside another page.</p>
        </div>
        </div>
        </div>
    `
});
