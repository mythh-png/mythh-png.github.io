# MYTH — cover art portfolio

The site lives at **https://mythh-png.github.io**

Everything is plain HTML, CSS and images. There is nothing to build and nothing to install.

---

## Adding a new cover

1. Go to **https://github.com/mythh-png/mythh-png.github.io**
2. Click the **`covers`** folder.
3. Click **Add file** (top right), then **Upload files**.
4. Drag your image in from your computer.
   **Before you upload, rename the file like this:**

   ```
   Song Title - @artist.jpg
   ```

   For example: `Midnight Drive - @s0rrowmusic.jpg`

   The part before the dash becomes the title, the part after becomes the artist,
   exactly as you type it. Keep the ` - ` with a space on each side.
5. Click the green **Commit changes** button.

That's it. Wait about a minute, refresh the site, and the new cover is at the
front of the grid marked "New work". No code, no settings.

---

## Rules for the file

- JPG, PNG or WEBP.
- Square works best (the grid is square). Anything else gets cropped to the centre.
- Keep it under about 1.5 MB so the page stays fast. 1000 x 1000 px is plenty.
- Use a normal filename with no `#`, `?` or `/` in it.

## Removing a cover

Open the `covers` folder, click the file, click the **bin icon** (top right),
then **Commit changes**.

## Changing your email or Instagram

Open `index.html`, click the pencil icon, and edit the two links near the bottom
in the Contact section. They look like `mailto:myth.png@gmail.com` and
`instagram.com/mythh.png`.

## The 32 covers that shipped with the site

These are listed inside `app.js` in the `GALLERY` list, with their titles,
artists and dates. You do not need to touch that list to add new work —
anything you drop into `covers/` is picked up automatically.
