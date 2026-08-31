// Lesano 95 app: recycle
window.LesanoApps = window.LesanoApps || [];

window.LesanoApps.push({

        id: "recycle",
        name: "Recycle Bin",
        icon: "🗑️",
        path: "/recycle",

    render: ()=>`
        <div class="center">
        <div class="trash">🗑️</div>
        <h2>Empty</h2>
        <p>Nothing interesting has been deleted.</p>
        <p class="small">Yet.</p>
        </div>
    `
});
