# Quick Start: Deploy to GitHub in 5 Minutes

## What You Need

- Git installed on your computer
- Your GitHub account (agrishita)

## Step-by-Step Instructions

### 1. Build the Project

```bash
cd note-taking-app
pnpm install
pnpm build
```

### 2. Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: minimalist note-taking app"
git branch -M main
```

### 3. Create Repository on GitHub

1. Go to https://github.com/new
2. Enter repository name: **minimalist-notes**
3. Choose **Public**
4. Click **Create repository**

### 4. Push Code to GitHub

Copy the commands from GitHub after creating the repository. They'll look like:

```bash
git remote add origin https://github.com/agrishita/minimalist-notes.git
git push -u origin main
```

### 5. Enable GitHub Pages

1. Go to https://github.com/agrishita/minimalist-notes/settings
2. Scroll to **Pages** (left sidebar)
3. Under **Source**, select **Deploy from a branch**
4. Select **main** branch
5. Select **/(root)** folder
6. Click **Save**

### 6. Wait for Deployment

GitHub Actions will automatically:
- Build your project
- Deploy to GitHub Pages
- This takes about 1-2 minutes

### 7. Access Your App

Visit: **https://agrishita.github.io/note-taking-app/**

## That's It! 🎉

Your note-taking app is now live on the internet!

## Making Updates

Every time you push to the `main` branch:

```bash
git add .
git commit -m "Your update message"
git push
```

GitHub automatically rebuilds and deploys your changes (takes ~1-2 minutes).

## Troubleshooting

**App not loading?**
- Wait 2-3 minutes for deployment to complete
- Check GitHub Actions tab for errors
- Clear browser cache (Ctrl+Shift+Delete)

**Styling broken?**
- Ensure `base: '/note-taking-app/'` is in `vite.config.ts` ✓ (already done)
- Rebuild: `pnpm build`
- Push changes: `git push`

**Notes not saving?**
- This is normal - localStorage is per-domain
- Your notes are stored locally in your browser
- They persist on that domain

## Need Help?

Check the full guide: [GITHUB_DEPLOYMENT.md](./GITHUB_DEPLOYMENT.md)

---

**Your app URL**: https://agrishita.github.io/note-taking-app/
