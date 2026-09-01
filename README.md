# Days Left — Official Website

Official static website for the open-source Android application **[Days Left](https://github.com/TheNexvion/DaysLeft)**.

---

## Overview

**Days Left** is a clean, minimal, and offline-first Android countdown application designed to track birthdays, anniversaries, deadlines, holidays, and milestones with zero distractions and total privacy.

This website serves as the landing page, feature showcase, screenshot gallery, APK download portal, and privacy policy documentation.

- **Live Website**: [https://thenexvion.github.io/DaysLeftWebsite/](https://thenexvion.github.io/DaysLeftWebsite/)
- **Android App Repository**: [https://github.com/TheNexvion/DaysLeft](https://github.com/TheNexvion/DaysLeft)
- **Latest Release**: [https://github.com/TheNexvion/DaysLeft/releases/tag/v1.0.0](https://github.com/TheNexvion/DaysLeft/releases/tag/v1.0.0)

---

## Tech Stack & Architecture

- **HTML5**: Semantic markup, Open Graph metadata, accessible landmarks, and ARIA attributes.
- **Vanilla CSS3**: Modern design system using CSS custom properties (variables), mobile-first responsive Grid and Flexbox layouts, subtle elevation, and smooth transitions.
- **Vanilla JavaScript**: Lightweight script for mobile navigation menu toggle, dynamic scroll styling, accessible keyboard dismissal, and active link tracking.
- **Zero Frameworks / Build Steps**: No React, Vue, Tailwind CDN, or node bundlers needed. Loads instantly and runs directly in any browser.
- **100% Relative Paths**: Compatible with GitHub Pages subdirectory hosting (e.g. `/DaysLeftWebsite/`).
- **Source-Only Repository**: APK binaries are hosted exclusively under [GitHub Releases](https://github.com/TheNexvion/DaysLeft/releases) in the main Android repository.

---

## Project Structure

```text
DaysLeftWebsite/
├── assets/
│   ├── icon.png            # Days Left calendar app icon
│   ├── home.png            # Dashboard / Home screenshot
│   ├── add-event.png       # Add event screen screenshot
│   ├── event-details.png   # Event details screen screenshot
│   ├── details.png         # Event details screenshot alias
│   └── edit-event.png      # Edit event screen screenshot
├── index.html              # Main landing page
├── privacy.html            # Official Privacy Policy
├── style.css               # Vanilla CSS design system
├── script.js               # Vanilla JavaScript interactions
├── .gitignore              # Git ignore rules
└── README.md               # Project documentation
```

---

## Local Development & Preview

Because this is a pure static website, you can view it locally without any installation or build steps:

1. **Directly in Browser**:
   - Double-click `index.html` or open it directly in any modern browser.

2. **Using a Local Static Server**:
   ```bash
   # Using Python 3
   python -m http.server 8000

   # Using Node.js
   npx serve .
   ```
   Then visit `http://localhost:8000`.

---

## GitHub Pages Deployment

1. Push this repository to GitHub: `https://github.com/TheNexvion/DaysLeftWebsite`.
2. Navigate to **Settings** > **Pages**.
3. Under **Branch**, select `main` (or `master`) and folder `/ (root)`.
4. Click **Save**. GitHub Pages will automatically publish the site at `https://thenexvion.github.io/DaysLeftWebsite/`.

---

## License

This project is open-source. For the Android application source code and licensing details, see the [Days Left Android Repository](https://github.com/TheNexvion/DaysLeft).
