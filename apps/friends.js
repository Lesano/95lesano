// Lesano 95 app: friends
window.LesanoApps = window.LesanoApps || [];

window.LesanoApps.push({

        id: "friends",
        name: "Friends",
        icon: "👥",
        path: "/friends",

    render: ()=>`
        <h2>My Friends</h2>
        <p class="small">Some of the people who are part of my little corner of the Internet.</p>
        <div class="friend">
        <span>🦊</span>
        <div class="friend-info">
        <b>Bluemoon</b>
        <small>Nice person and very friendly</small>
        </div>
        </div>
        <div class="friend">
        <span>🐺</span>
        <div class="friend-info">
        <b>Yoon</b>
        <small>Another nice person</small>
        </div>
        </div>
        <div class="friend">
        <span>❤️</span>
        <div class="friend-info">
        <b>Paul</b>
        <small>IRL Friend and cool</small>
        </div>
        </div>
        <div class="friend">
        <span>🦡</span>
        <div class="friend-info">
        <b>Opossum</b>
        <small>A person i talk every day like anothers on list</small>
        </div>
        </div>
        <p class="small">If you not on the list probably i will add soon.</p>
    `
});
