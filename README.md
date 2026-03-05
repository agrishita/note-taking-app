# Note-Taking App

A minimalist, distraction-free note-taking application built with React, Vite, and TailwindCSS. All data is stored locally in your browser using localStorage, making it perfect for privacy-conscious users.

## Features

- **Create, Edit, and Delete Notes**: Full CRUD operations with instant updates
- **Search Functionality**: Quickly find notes by title or content
- **Tag System**: Organize notes with custom tags and filter by them
- **Local Storage**: All data persists in your browser—no server required
- **Minimalist Design**: Clean, distraction-free interface with warm sage green accents
- **Responsive Layout**: Works seamlessly on desktop and tablet devices
- **Real-time Updates**: Instant feedback with toast notifications

## Design Philosophy

This app follows a **Minimalist Zen** design approach:

- **Warm Sage Green Accent** (#8B9D6F) for a calm, natural feel
- **Off-white Background** (#FAFAF8) with generous whitespace
- **Serif Headers + Sans-serif Body**: Playfair Display (headers) paired with Inter (body)
- **Light Theme**: Optimized for focus and clarity
- **Smooth Animations**: Subtle, non-distracting transitions

## Technology Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS 4 + shadcn/ui components
- **Icons**: Lucide React
- **Notifications**: Sonner
- **State Management**: React Context API
- **Storage**: Browser localStorage

## Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:3000`

### Building for Production

```bash
# Build the app
pnpm build

# Preview the production build
pnpm preview
```

## Deployment to GitHub Pages

This app is a static site and can be easily deployed to GitHub Pages.

### Step 1: Prepare Your Repository

1. Create a new repository on GitHub (e.g., `note-taking-app`)
2. Clone it to your local machine
3. Copy all files from this project into your repository

### Step 2: Update Configuration

For GitHub Pages deployment, you need to set the base path in `vite.config.ts`:

```typescript
// If deploying to https://username.github.io/note-taking-app/
// Add this to the defineConfig:
export default defineConfig({
  base: '/note-taking-app/',
  // ... rest of config
});
```

Or if deploying to a user/organization site (https://username.github.io/):

```typescript
export default defineConfig({
  base: '/',
  // ... rest of config
});
```

### Step 3: Build and Deploy

```bash
# Build the production bundle
pnpm build

# The dist/public folder contains your static site
```

### Step 4: Configure GitHub Pages

1. Go to your repository settings
2. Navigate to **Pages** section
3. Under **Source**, select **Deploy from a branch**
4. Select the branch where you'll push the `dist/public` folder (typically `main` or `gh-pages`)
5. Save

### Step 5: Push to GitHub

Option A: Using `gh-pages` branch (recommended)

```bash
# Install gh-pages package
pnpm add -D gh-pages

# Add deploy script to package.json
# "deploy": "pnpm build && gh-pages -d dist/public"

# Deploy
pnpm deploy
```

Option B: Manual push to `gh-pages` branch

```bash
# Build the app
pnpm build

# Create or switch to gh-pages branch
git checkout --orphan gh-pages

# Remove all files and add only the dist/public contents
git rm -rf .
cp -r dist/public/* .

# Commit and push
git add .
git commit -m "Deploy to GitHub Pages"
git push origin gh-pages
```

## Project Structure

```
note-taking-app/
├── client/
│   ├── public/              # Static assets (favicon, robots.txt)
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── NoteEditor.tsx
│   │   │   ├── NoteList.tsx
│   │   │   └── ui/          # shadcn/ui components
│   │   ├── contexts/        # React contexts
│   │   │   ├── NotesContext.tsx
│   │   │   └── ThemeContext.tsx
│   │   ├── pages/           # Page components
│   │   │   └── Home.tsx
│   │   ├── App.tsx          # Main app component
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles & design tokens
│   └── index.html           # HTML template
├── vite.config.ts           # Vite configuration
├── tailwind.config.ts       # TailwindCSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## Usage

### Creating a Note

1. Click the **"New Note"** button in the sidebar
2. Enter a title and content
3. Add tags by typing in the tag input and pressing Enter
4. Click **"Save"** to persist changes

### Searching Notes

Use the search bar to find notes by title or content. Results update in real-time.

### Filtering by Tags

Click on any tag in the **"Filter by Tag"** section to show only notes with that tag. Multiple tags can be selected.

### Deleting Notes

Click the trash icon next to any note in the sidebar to delete it permanently.

## Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Data Privacy

All your notes are stored **locally in your browser** using localStorage. No data is sent to any server. Your notes remain private and under your control.

## Customization

### Changing Colors

Edit the CSS variables in `client/src/index.css`:

```css
:root {
  --primary: #8B9D6F;           /* Sage green */
  --background: #FAFAF8;        /* Off-white */
  --foreground: #2A2A28;        /* Dark text */
  /* ... other colors */
}
```

### Changing Fonts

Update the Google Fonts import in `client/index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT:wght@400;700&display=swap" rel="stylesheet" />
```

Then update the font-family in `client/src/index.css`.

## Development

### Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm check` - Run TypeScript type checking
- `pnpm format` - Format code with Prettier

### Adding New Components

1. Create component in `client/src/components/`
2. Use shadcn/ui components for consistency
3. Follow the existing component patterns

### Adding New Pages

1. Create page component in `client/src/pages/`
2. Add route in `client/src/App.tsx`
3. Import and use the page component

## Troubleshooting

### Notes not persisting

- Check if localStorage is enabled in your browser
- Clear browser cache and reload
- Check browser console for errors

### Styling issues

- Clear the `.next` or `dist` folder and rebuild
- Restart the development server
- Ensure TailwindCSS is properly configured

### Build errors

- Delete `node_modules` and `pnpm-lock.yaml`
- Run `pnpm install` again
- Check Node.js version (should be 18+)

## License

MIT

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## Support

For issues or feature requests, please create an issue in the repository.
