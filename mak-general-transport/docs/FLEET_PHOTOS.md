# Fleet photos (automatic)

Put a photo in one of these folders and it shows up on the home Fleet section, the /fleet page and the service pages after the next deploy:

- `public/fleet/cars/` staff pick & drop vehicles (SUVs, pickups)
- `public/fleet/trucks/` trucks
- `public/fleet/construction/` construction / site photos (also the Construction service gallery)

Rules
- Formats: jpg, jpeg, png, webp, avif, gif, jfif. Wide photos (about 16:10) look best.
- The file name is the title: `Toyota Hilux 4x4.jpg` shows as "Toyota Hilux 4x4". Dashes, underscores and camelCase become spaces.
- To give a photo a translated title, description and bullet points, add `vehicles.items.<file name without extension>` (`tab`, `title`, `text`, `uses`) in `messages/en/pages.json` and `messages/ar/pages.json`. See `prado` for an example.
- Studio shots on a white background are shown whole; other photos fill the frame (detected automatically).
- Only license-clean or company-owned photos; log the source in `ASSET-LICENSES.md`.
- Photos named in `ORDER` (src/lib/fleet.ts) come first; the rest follow alphabetically.
- The change goes live when the folder change is committed and pushed (Vercel builds from GitHub).
