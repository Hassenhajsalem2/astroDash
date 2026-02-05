# Astro Admin Dashboard

## 🚀 How to Publish

### Option 1: GitHub Pages (Recommended)
This project is configured to deploy automatically to GitHub Pages.

1. Create a new repository on GitHub.
2. Push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
3. Go to your repository settings -> **Pages**.
4. Set the **Source** to "GitHub Actions".
5. The dashboard will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`.

### Option 2: Vercel / Netlify
1. Create an account on [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
2. Connect your GitHub repository.
3. The settings should be detected automatically (`npm run build`, output: `dist`).
4. Click **Deploy**.

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   └── styles/
└── package.json
```

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
