# CSV Editor

A browser-based CSV editor built with React. Upload a CSV file, edit cells inline, add or remove rows and columns, then export your changes — all without sending data to a server.

**Live demo:** [https://YOUR_USERNAME.github.io/github_host_csv_reader/](https://YOUR_USERNAME.github.io/github_host_csv_reader/)

## Features

- Upload CSV files via drag-and-drop or file picker
- Edit headers and cell values in a spreadsheet-like table
- Add or delete rows and columns
- Export edited data as a new CSV file
- Start from a blank sheet
- Fully client-side — your data never leaves the browser

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub named `github_host_csv_reader` (or update the `base` path in `vite.config.ts` to match your repo name).

2. Push this project to the repository:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: CSV editor"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/github_host_csv_reader.git
   git push -u origin main
   ```

3. Enable GitHub Pages in your repository settings:
   - Go to **Settings → Pages**
   - Under **Build and deployment**, set **Source** to **GitHub Actions**

4. The included workflow (`.github/workflows/deploy.yml`) will automatically build and deploy on every push to `main`.

5. After the workflow completes, your site will be available at:

   ```
   https://YOUR_USERNAME.github.io/github_host_csv_reader/
   ```

### Custom repository name

If your repo has a different name, update the `base` option in `vite.config.ts`:

```ts
base: mode === 'production' ? '/your-repo-name/' : '/',
```

## Tech stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [PapaParse](https://www.papaparse.com/) for CSV parsing and generation
