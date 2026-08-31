# Lesano 95 Apps

Each application now has its own file:

```text
apps/
├── about.js
├── computer.js
├── explorer.js
├── favorites.js
├── friends.js
├── games.js
├── links.js
├── music.js
├── profile.js
├── recycle.js
└── thoughts.js
```

## Create an app

1. Copia uma das apps existentes.
2. Renomeia o ficheiro, por exemplo `photos.js`.
3. Altera `id`, `name`, `icon`, `path` e `render`.
4. Adiciona o script ao `index.html` antes de `js/app.js`.

Exemplo:

```js
window.LesanoApps = window.LesanoApps || [];
window.LesanoApps.push({
  id: "photos",
  name: "Photos",
  icon: "📷",
  path: "/photos",
  render: () => `
    <h2>My Photos</h2>
    <p>Photos go here.</p>
  `
});
```

The desktop and Start Menu are generated automatically by the runtime.
