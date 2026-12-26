GAMEZZ OF GAMERZZZ — STARTER PROJECT

WHAT'S INCLUDED
- Responsive gaming homepage
- Search and category filters
- One playable sample game: Neon Racer
- Two clearly marked coming-soon game cards

HOW TO RUN
1. Extract this ZIP file.
2. Open the extracted folder in Visual Studio Code.
3. In VS Code, choose File > Open Folder and select gamezz-of-gamerzzz.
4. Open index.html in a browser to preview the site.
5. Recommended: install the "Live Server" extension in VS Code, right-click index.html, and choose "Open with Live Server".

HOW TO ADD A GAME MANUALLY
1. Put the browser game's folder inside the "games" folder.
2. Make sure that game folder contains an index.html entry point.
3. Open script.js.
4. Add a new object to the games array, matching the Neon Racer example:
   {
     title: "My New Game",
     category: "Arcade",
     description: "A short description.",
     folder: "games/my-new-game/",
     symbol: "🎮",
     tag: "PLAYABLE NOW"
   }
5. Save and refresh the homepage.

IMPORTANT
This is a front-end starter project. It does NOT yet contain a real admin dashboard, private login, database, or secure game upload system. Do not add an admin password to script.js or HTML. We will build admin authentication and file uploads with a trusted backend before making uploads available online.

Fonts are loaded from Google Fonts when internet access is available. The site still works without them, using fallback fonts.
