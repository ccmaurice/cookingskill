# Mauri's Cooking Portfolio

This is a simple static portfolio site showcasing cooking skills and sample recipes.

Files
- `index.html` — main page with sections: About, Recipes, Gallery, Contact
- `style.css` — responsive styles
- `script.js` — modal behavior for recipes and contact form handler

How to preview
1. Open `index.html` directly in your browser (double-click the file) OR use a simple local server.

On Windows PowerShell you can run:

```powershell
# From the project folder
python -m http.server 5500
# Then open http://localhost:5500 in your browser
```

Customizing
- Replace placeholder images with your photos.
- Edit the `RECIPES` object in `script.js` to change recipe details.
- Add more CSS in `style.css` for personalized styling.

Notes
- The contact form uses a client-side alert for demo purposes. To accept messages, hook the form to a server endpoint or a service like Formspree.
