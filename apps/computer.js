// Lesano 95 app: computer
window.LesanoApps = window.LesanoApps || [];

window.LesanoApps.push({

        id: "computer",
        name: "My Computer",
        icon: "💻",
        path: "/computer",

    render: ()=>`
        <h2>My Computer</h2>
        <div class="drive">💾 <b>LESANO (C:)</b>
        <small> Personal files & questionable ideas</small>
        </div>
        <div class="drive">📁 <b>Projects</b>
        <small> Python · bots · websites · OS experiments</small>
        </div>
        <hr>
        <p class="small">Lesano 95 · Personal Edition · 2026</p>
    `
});
