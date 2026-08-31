// Lesano 95 app: profile
window.LesanoApps = window.LesanoApps || [];

window.LesanoApps.push({

        id: "profile",
        name: "Lesano.exe",
        icon: "🐆",
        path: "/",

    render: ()=>`
        <div class="profile">
        <div class="oc-placeholder">
        <img src="assets/images/lesano-oc.png" alt="Lesano OC" onerror="this.style.display='none'">
        <div class="placeholder-text">
        <span>🐆</span>
        <b>LESANO OC</b>
        <small>assets/images/lesano-oc.png</small>
        </div>
        </div>
        <div>
        <div class="eyebrow">PERSONAL PROFILE</div>
        <h1>Lesano Tsuki</h1>
        <p class="role">Programmer · Gamer · Snow Leopard</p>
        <p>Hello! Welcome to my little corner of the Internet.</p>
        <p>Image picture made by: Bluemoon</p>
        </div>
        </div>
        <hr>
        <div class="quote">“Code, create, play, repeat.”</div>
    `
});
