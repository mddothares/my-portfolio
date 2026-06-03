# Md. Hares | Personal Portfolio

A sleek, modern, single-page personal portfolio website designed for **Md. Hares**. This website is completely static, containing no backend or database, making it ideal for fast hosting on platforms like GitHub Pages.

## Features

- **Modern Responsive Design**: Glassmorphic UI, responsive layouts for desktop, tablet, and mobile devices.
- **Dark/Light Mode**: Full theme customization that persists using local storage and automatically respects system color-scheme preferences.
- **Scroll-triggered Animations**: Fade-ins and slide-ups using JavaScript's native Intersection Observer API.
- **Interactive Experience & Education Timelines**: Chronological timelines for academic progression and toggle tabs to switch between employment and volunteer roles.
- **Client-validated Contact Form**: Interactive feedback loops when simulated contact message is sent.

## Technology Stack

- **Markup**: HTML5 (Semantic and SEO optimized)
- **Styling**: Vanilla CSS3 (Custom properties, grid, flexbox, and keyframes)
- **Interactions**: Vanilla JavaScript (ES6)
- **Icons**: FontAwesome v6
- **Typography**: Google Fonts (Outfit & Inter)

## Directory Structure

```text
portfolio/
│
├── assets/
│   ├── profile.jpg     # User profile headshot
│   └── cv.pdf          # Downloadable CV PDF file
│
├── index.html          # Main HTML entry point
├── style.css           # Styling sheet (design system & layouts)
├── script.js           # Interactive script
└── readme.md           # This documentation file
```

## Running Locally

Because this project is built entirely on native web standards, you do not need to install complex dependencies.

### Option 1: Direct Open
Simply double-click the `index.html` file in your file explorer to open it in your default web browser.

### Option 2: Live Server (Recommended)
To run a local development server:
- **VS Code Extension**: Install "Live Server" and click "Go Live" at the bottom right.
- **Python**: Run `python -m http.server 8000` in the directory, then navigate to `http://localhost:8000`.
- **NodeJS/npm**: Run `npx serve` in the directory.

---

## Deploying to GitHub Pages

To host this portfolio for free on your custom GitHub Pages URL (e.g. `https://mddothares.github.io/my-portfolio/`):

1. **Create a GitHub Repository**: Create a new repository on GitHub (e.g., named `my-portfolio` or `portfolio`).
2. **Push the Files**: Commit and push all files in this workspace to your repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of static portfolio"
   git remote add origin https://github.com/your-username/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```
3. **Configure Pages Setting**:
   - Go to your repository page on GitHub.
   - Click on the **Settings** tab.
   - Click on the **Pages** menu item under the *Code and automation* section.
   - Under **Build and deployment -> Source**, select **Deploy from a branch**.
   - Under **Branch**, select `main` (or the branch you pushed to) and `/ (root)`.
   - Click **Save**.
4. **Visit Your Site**: Within a couple of minutes, your portfolio will be live at the URL displayed at the top of the Pages settings page!