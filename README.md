# Label It

An object-labeling meme game for a live discussion session. Participants pick a stock template, place short text labels **on** the people and objects in the picture, post the result to a shared Padlet board, and let the room guess the claim the meme makes before the maker reveals it.

Object-labeling memes work as multimodal metaphors (Scott, 2021): a label turns a figure in the photograph into something else, and viewers build an occasion-specific ("ad hoc") concept from each label. The game enforces the genre's rule: labels go on people and objects; there are no top or bottom caption bars.

## How to play

1. **Deal a card.** You get a random template and an AI topic. Redraw either one, or pick any template from the gallery.
2. **Label it.** Type into the label boxes and drag the labels onto people and objects. Labels only, no captions.
3. **Write your intended claim** in the private box. It is never drawn on the image and stays in your browser.
4. **Download or copy** the image, then post it to the Padlet (button or QR code).
5. **The room comments** with the claim they think your meme makes; then press **Reveal** to show yours full screen.

## Changing the Padlet link

Edit `config.js` and change `PADLET_URL` (the board) and `PADLET_SLIDESHOW_URL` (the presenter view). If the board changes, also replace `assets/padlet-qr.png` with a new QR code. The round length (`ROUND_SECONDS`) is set there too.

## Running locally

No build step. Open `index.html` directly, or serve the folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Hosting on GitHub Pages

Push this folder as a repository, then on GitHub go to **Settings → Pages → Build and deployment → Deploy from a branch**, choose **main** and **/ (root)**, and save. All paths are relative and `.nojekyll` is included, so the site works from the repository root.

## Files

- `index.html`, `style.css`, `app.js` — the app
- `config.js` — Padlet links and timer length
- `templates.js` — template list, default label positions, example labels, credits, and topic cards
- `templates/` — the 12 template images (self-hosted so PNG export works)
- `assets/padlet-qr.png` — QR code for the Padlet board

## Credits

- Blank templates from imgflip: [Distracted Boyfriend](https://imgflip.com/memetemplate/112126428), [Is This a Pigeon?](https://imgflip.com/memetemplate/100777631), [Left Exit 12 Off Ramp](https://imgflip.com/memetemplate/124822590), [Mother Ignoring Kid Drowning in a Pool](https://imgflip.com/memetemplate/252758727), [Running Away Balloon](https://imgflip.com/memetemplate/131087935), [Buff Doge vs. Cheems](https://imgflip.com/memetemplate/247375501), [Three-Headed Dragon](https://imgflip.com/memetemplate/187102311), [Grant Gustin over Grave](https://imgflip.com/memetemplate/221578498), [Two Buttons](https://imgflip.com/memetemplate/87743020), [Bike Fall](https://imgflip.com/memetemplate/79132341), [Epic Handshake](https://imgflip.com/memetemplate/135256802), [Soldier Protecting Sleeping Child](https://imgflip.com/memetemplate/171305372).
- Genre background: [Know Your Meme, "Object Labeling"](https://knowyourmeme.com/memes/object-labeling); Scott, K. (2021) on object-labeling memes, multimodal metaphor, and ad hoc concepts.
- Lettering: [Anton](https://fonts.google.com/specimen/Anton) via Google Fonts, with Impact and Arial Black fallbacks.

The templates are copyrighted images widely used as meme templates, included here for an educational activity.

Made for the Brown Bag session · Daocheng Lin, Haley Greer, Abram Anders
