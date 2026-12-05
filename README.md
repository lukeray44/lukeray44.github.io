# Luke Ray — Portfolio

A small, responsive, static portfolio site built with plain HTML, CSS and JavaScript. No build step, framework, or package installation is required.

## Preview locally

Open `index.html` in a browser. For a local server, run one of these from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository. For a root portfolio URL, name it `YOUR-USERNAME.github.io`.
2. Upload the contents of this folder (not the enclosing folder) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
5. Save. GitHub Pages will publish the site at your repository's Pages URL.

## Customise

- Edit the About paragraph and section copy in `index.html`.
- Edit game descriptions, tabs, tags, art paths and links in the `games` array in `script.js`.
- Replace the SVG artwork in `assets/` with your own screenshots or artwork, keeping the same filenames (or update the paths in `script.js`).
- The Shorts cards are currently topic/category links to `https://yt.lukeray.dev/`. Replace them with individual video URLs and titles when you have the exact clips you want to feature.
- Change colours and layout in `styles.css` using the variables at the top of the file.

The page uses Google Fonts when online and falls back to system fonts if they are unavailable.
