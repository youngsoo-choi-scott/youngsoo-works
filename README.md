# ysooworks — Website Starter

A lightweight static website starter inspired by the supplied Cargo reference.

## Included
- Minimal header and footer
- Two-column masonry-style homepage
- One representative thumbnail per project
- Separate project detail pages
- Information page
- Subtle scroll reveal (opacity 0 → 1 only)
- No thumbnail hover effect, icons, external libraries or frameworks
- Responsive layout

## Preview locally
Open the folder in VS Code and use Live Server, or open `index.html` in a browser.

## Customize
1. Replace `ysooworks`, email, Instagram URL and location in the HTML files.
2. Replace the SVG files in `assets/images/` with your project thumbnails. Keep the filenames or update the `src` paths in `index.html`.
3. Edit project names, dates and links in `index.html`.
4. Add a project detail folder under `projects/` and link to its `index.html`.
5. Add each new homepage card inside either `.gallery-column` in `index.html`. Choose the column to control its vertical position.
6. Adjust spacing and typography in `css/style.css` under `:root`.

## Scroll reveal
The homepage thumbnail fades in when it enters the viewport. The effect changes opacity only; it does not move or scale the image. Users who prefer reduced motion see images immediately.

## Deploy
Push the folder contents to GitHub and enable GitHub Pages in repository settings.
