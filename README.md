<p align="center">
  <img src="favicon-192.png" width="128" alt="khavishauckaloo.github.io icon">
</p>

<h1 align="center">khavishauckaloo.github.io</h1>

<p align="center"><i>My portfolio and app store.</i></p>

<p align="center">
  <a href="https://github.com/khavishauckaloo/khavishauckaloo.github.io/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
</p>

My developer portfolio and app store for my GitHub projects: search, filter, browse screenshots and download.

**[Visit the site →](https://khavishauckaloo.github.io/)**

The Projects section is managed with **[Pagesmith](https://github.com/khavishauckaloo/pagesmith)**, my own
desktop app.

<p align="center">
  <img src="screenshots/homepage-dark.webp" alt="Home page">
</p>

| Projects | Search |
| :---: | :---: |
| ![Projects page](screenshots/projects-dark.webp) | ![Search dialog](screenshots/search-dark.webp) |
| **Now** | **Work with me** |
| ![Now page](screenshots/now-dark.webp) | ![Work page](screenshots/work-dark.webp) |

## How it works

Plain HTML, CSS and JavaScript. GitHub Pages serves `main` as it is, with no build on the server.

```
catalog.json ──Pagesmith──▶ projects.html, projects/*.html, search list, sitemaps ──▶ GitHub Pages
      ▲
project-store.json in each project repository
```

- **`catalog.json`** holds every category, type and project on the site.
- **Pagesmith** generates the Projects pages from it, commits and pushes.
- **Icons and screenshots** are loaded from each project repository (`.github/icon.png`, `.github/app/`).
- **Screenshots** show as a slideshow: buttons, arrow keys, swipe or drag.
- **Downloads** list the platforms configured for that project. Links marked "keep updated" follow the newest release.
- Nothing depends on repository topics.

## Editing

| To change | Do this |
| --- | --- |
| Projects, categories, types | use Pagesmith |
| About, Now, Work pages | edit `index.html`, `now.html`, `work.html` |

`projects/*.html`, the cards and filters in `projects.html`, and the project entries in `assets/data.js`
are generated, so hand edits there are overwritten on the next publish.

## License

[MIT](LICENSE) for the code. My CV, photo, name and written content are not licensed for reuse.
