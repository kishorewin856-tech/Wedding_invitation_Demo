# Elegant Christian Wedding Invitation Website
### Developed by KSD Digital Studio — Portfolio Demo

A romantic, bilingual (**English & Tamil**) Christian wedding invitation website built with pure **HTML5, CSS3, and Vanilla JavaScript**. No frameworks, build tools, or npm packages are required.

---

## Folder Structure

```text
christian-wedding/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── config.js       # Centralized customization file
│   └── script.js       # Interactive features & animations
├── assets/
│   ├── images/         # Couple portraits & 6 gallery photos
│   ├── music/          # Optional wedding-theme.mp3
│   └── icons/
└── README.md
```

## Running Locally

```bash
cd christian-wedding
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Customizing for a New Couple

Open `js/config.js` to edit:
- Groom & bride names (English and Tamil)
- Parents' names
- Wedding & reception dates, times, venues, and Google Maps links
- Welcome message, invitation text, and Bible verses
- Couple portrait paths & gallery image paths
- Optional background music path (`assets/music/wedding-theme.mp3`)

## Deployment

Upload the entire folder directly to **Netlify**, **GitHub Pages**, or any static web host.
