# GitHub Pages Deployment Guide

This document explains how to deploy the note-taking app to GitHub Pages.

## Prerequisites

- GitHub account (you already have: agrishita)
- Git installed on your local machine
- The project code (either cloned or exported from Manus)

## Deployment Steps

### Step 1: Build the Project

First, build the production bundle:

```bash
cd note-taking-app
pnpm install
pnpm build
```

This creates a `dist/public` folder with all the static files.

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `minimalist-notes`
3. Description: "A minimalist, distraction-free note-taking app"
4. Choose Public (so it's accessible)
5. Click "Create repository"

### Step 3: Push Code to GitHub

Navigate to your project and initialize git:

```bash
cd note-taking-app
git init
git add .
git commit -m "Initial commit: minimalist note-taking app"
git branch -M main
git remote add origin https://github.com/agrishita/minimalist-notes.git
git push -u origin main
```

### Step 4: Configure GitHub Pages

1. Go to your repository: https://github.com/agrishita/minimalist-notes
2. Click **Settings** (top right)
3. Scroll to **Pages** section (left sidebar)
4. Under **Source**, select **Deploy from a branch**
5. Select branch: **main**
6. Select folder: **/(root)** or **/docs** (depending on your setup)
7. Click **Save**

### Step 5: Deploy Using GitHub Actions (Recommended)

Create a GitHub Actions workflow file:

1. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 10
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Build
        run: pnpm build
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist/public
          cname: agrishita.github.io/note-taking-app
```

2. Commit and push:

```bash
git add .github/workflows/deploy.yml
git commit -m "Add GitHub Actions deployment workflow"
git push
```

### Step 6: Access Your App

After deployment completes, your app will be available at:

**https://agrishita.github.io/note-taking-app/**

## Verification

1. Check deployment status in GitHub:
   - Go to your repository
   - Click **Actions** tab
   - Watch the workflow run
   - Once complete (green checkmark), your app is live

2. Test the app:
   - Visit https://agrishita.github.io/note-taking-app/
   - Create a test note
   - Verify all features work

## Troubleshooting

### App not loading
- Check that `base: '/note-taking-app/'` is set in `vite.config.ts`
- Clear browser cache and reload
- Check GitHub Actions logs for build errors

### Styling looks broken
- Ensure CSS files are properly bundled in `dist/public`
- Check browser console for 404 errors on CSS/JS files
- Verify the base path is correct in all asset URLs

### Notes not persisting
- This is normal - localStorage works per domain
- Notes created at `agrishita.github.io/note-taking-app/` are separate from local development

## Updates and Maintenance

To update your app:

1. Make changes locally
2. Test with `pnpm dev`
3. Commit and push to main:
   ```bash
   git add .
   git commit -m "Your update message"
   git push
   ```
4. GitHub Actions automatically rebuilds and deploys

## Custom Domain (Optional)

If you want to use a custom domain:

1. Purchase a domain
2. Update DNS settings to point to GitHub Pages
3. Add CNAME file to your repository
4. Update GitHub Pages settings with your custom domain

## Support

For issues:
- Check GitHub Actions logs for build errors
- Review browser console for runtime errors
- Ensure Node.js and pnpm versions match requirements
- Check that all dependencies are installed: `pnpm install`

---

**Your live app**: https://agrishita.github.io/note-taking-app/
