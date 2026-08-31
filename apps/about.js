// Lesano 95 app: about
window.LesanoApps = window.LesanoApps || [];

window.LesanoApps.push({

        id: "about",
        name: "About Me",
        icon: "📄",
        path: "/about",

    render: ()=>`
        <h2>About Me</h2>
        <p>I am an amateur programmer, gamer, and fan of technology and retro systems.</p>
        <p>I like Python, Linux, building projects, and experimenting with random ideas.</p>
        <hr>
        <dl class="facts">
        <dt>Name</dt>
        <dd>Lesano Tsuki</dd>
        <dt>Location</dt>
        <dd>🇵🇹 Portugal</dd>
        <dt>Animal</dt>
        <dd>🐆 Snow Leopard</dd>
        <dt>Language</dt>
        <dd>🐍 Python</dd>
        </dl>
    `
});
