# Tugas 4 - Navbar & Multi-Section Layout Project

This is a simple demo implementation for Tugas 4 (Navbar & Multi-Section) built with vanilla JavaScript and Tailwind CDN for styling.

Structure
- `index.html` - entry page
- `src/components/Navbar.js` - Navbar JS component (sticky, mobile toggle, active link highlight)
- `src/components/Footer.js` - Footer component that prints current year
- `src/main.js` - mounts components and creates the three sections

How to run
1. Open `index.html` in a browser. For full behavior (module import) use a local server. On Windows you can run PowerShell:

```powershell
cd "C:\xampp\htdocs\Navbar & Multi Section"
# Simple static server using Python (if installed)
python -m http.server 8080
# then open http://localhost:8080
```

Notes
- Tailwind is included via CDN for quick preview. For a production-ready project, install Tailwind via npm and add a `tailwind.config.js` to keep theme consistent across the site.
- The Navbar is implemented as a JavaScript component to satisfy the assignment requirement.
