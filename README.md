# Another SMP — player's guide

A static site: open `index.html`, or upload the whole folder to any web host
(GitHub Pages, Netlify, your own server). No build step is needed.

## Filling in the server's numbers — `js/values.js`

Every number and on/off setting the guide mentions is in `js/values.js`, keyed
by its name in the extension's config. While a value is `null` it shows on the
pages as a dashed gold placeholder (hover it to see its key and the code's
default). Set `value` and every page that uses it updates:

    "combat.duration": { value: 30, unit: "seconds", ... }   ->  "30 seconds"
    "fort.raids.max_time": { value: "5 minutes", ... }
    "combat_log.kill": { value: false, type: "bool", ... }  ->  only the "off" text shows
    "vault.cannot_obtain": { value: ["elytra", "mace"], type: "list", ... }

## The meta rotation — `js/rotation.js`

The season's weeks, and what every item is in each week (one letter per week:
U usable, C collect, B banned, O open, X closed). The Meta rotation page
works out the current week from `start` (week 1, UTC) and highlights it, with
a live countdown to the next rotation. For a new season, change `start`,
`weeks` and the letters. To preview another moment, add
`?at=2027-01-05T12:00Z` to the page's address.

## Adding clips — `js/clips.js` and `clips/`

Each page has clip slots. Put a link next to a slot's id in `js/clips.js`:
a video file you drop in `clips/` (`"clips/raid-start.mp4"`), a YouTube link,
or a GIF. Leave it `null` to keep the placeholder.

A video shows its preview image (`clips/<id>.jpg`, the same name as the video)
until it comes near the screen; then it loads, and plays muted and looped while
on screen. To add a clip: make it small for the web, and take its first frame
as the preview (ffmpeg, in the folder with the recording):

    ffmpeg -i recording.mp4 -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -an -movflags +faststart clips/<id>.mp4
    ffmpeg -i clips/<id>.mp4 -frames:v 1 -q:v 4 clips/<id>.jpg

## Files

    *.html            the pages (generated; edit the text there or ask for changes)
    css/mostudio-theme.css   your theme, unchanged
    css/site.css      the guide's components, in the theme's style
    js/mostudio.js    your sidebar script, unchanged
    js/site.js        fills in values and clips, "On this page", the cooldown simulator
    img/logo-512.png  logo and favicon
    js/rotation.js    the season's rotation
    js/meta.js        draws the rotation page
    img/items/        item icons (the 26.3 client's textures) and block icons
                      (rendered with block-model-renderer, isometric)
