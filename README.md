# Pocket Museum

**A local-first exhibition studio for everyday objects.**

Turn a handful of objects into a small, story-led exhibition. Pocket Museum comes with eight original illustrated specimens, a sample exhibit, a collection archive, a curator’s desk, and a printable label maker.

## Start

Open the hosted GitHub Pages site or open `index.html` in a modern browser. No build step, account, API key, or server is needed.

For a local HTTP server, run this from the project directory if Python is installed.

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## What you can do

- Browse and search the illustrated object archive by category or story.
- Add your own objects with a name, category, story, optional photo, and illustration style.
- Create multiple exhibitions, edit curator notes, and arrange objects in order.
- Print cut-out catalogue labels or save them as a PDF using your browser’s print dialog.
- Export the entire workspace as JSON and import it on another device.

## Privacy and storage

Workspace data stays in the browser’s local storage. Photos are resized in the browser before saving. There is no backend, analytics, or automatic sharing. Browser storage is specific to the device and site origin. Clearing site data removes the workspace. Export a backup from the exhibit studio before clearing browser data or moving to another device. Importing replaces the current workspace after confirmation.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Accessible application shell |
| `styles.css` | Responsive interface and print styles |
| `art.js` | Original SVG object illustrations |
| `app.js` | Collection, exhibits, storage, import/export and printing |
| `icon.svg` | Application icon |

## Deploy on GitHub Pages

Push these files to the root of a public repository. In **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save. The site will be available at `https://YOUR-USERNAME.github.io/REPOSITORY/` after deployment.

## License

MIT. The included illustrations are original SVG artwork distributed under the same license.
