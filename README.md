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

Build locally and push the `dist/` folder to a `gh-pages` branch.

### 1. Build locally

```bash
npm run build
```

This creates the `dist/` folder.

### 2. Deploy `dist` to a `gh-pages` branch

**Using the `gh-pages` package (recommended):**

```bash
npm install -D gh-pages
```

Add to `package.json`:

```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

Then run:

```bash
npm run deploy
```

This pushes only the contents of `dist/` to a `gh-pages` branch.

**Or manually:**

```bash
npm run build
cd dist
git init
git add .
git commit -m "Deploy"
git branch -M gh-pages
git remote add origin https://github.com/tw40210/github_host_csv_reader.git
git push -f origin gh-pages
```

### 3. Configure GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Set **Source** to **Deploy from a branch**
3. Set **Branch** to `gh-pages` / `/ (root)`
4. Click **Save**

Your site will be live at:

**https://tw40210.github.io/github_host_csv_reader/**
### Custom repository name

If your repo has a different name, update the `base` option in `vite.config.ts`:

```ts
base: mode === 'production' ? '/your-repo-name/' : '/',
```

## Tech stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [PapaParse](https://www.papaparse.com/) for CSV parsing and generation
