// Lesano 95 app: system
window.LesanoApps = window.LesanoApps || [];

window.LesanoApps.push({

        id: "system",
        name: "System",
        icon: "⚙️",
        path: "/system",

    render: ()=>`
        <h2>Lesano 95 System</h2>
        <p>This is a small personal web computer built as one system.</p>
        <div class="item">
        <b>Version</b>
        <small>Lesano 95 1.0</small>
        </div>
        <div class="item">
        <b>Shell</b>
        <small>Desktop · Windows · Start Menu</small>
        </div>
        <div class="item">
        <b>Apps</b>
        <small>Modular JavaScript applications</small>
        </div>
        <div class="item">
        <b>Updated on</b>
        <small>31/08/2026</small>
        </div>
        <hr>
        <a href="https://github.com/lesano/95lesano" class="button">Source Code</a>
        <button class="button" onclick="window.triggerBSOD()">💙 Test BSOD</button>
        <p class="small">This is a harmless visual Easter egg.</p>
    `
});
