# Portfolio setup

Everything you edit is in **`content.js`**. You never need to touch `portfolio.js` or `style.css` for content.

## Preview it

```sh
cd ~/UGC-Portfolio
python3 -m http.server 8765
```

Open http://localhost:8765. Add `?mode=production` to see exactly what the live site will show.

- `mode: "preview"` shows the unfinished UGC demos as placeholders, unconfirmed terms and a red banner.
- `mode: "production"` hides anything without a real video. Unfinished demos disappear. **Switch before publishing.**

## Before you publish: checklist

**Confirm these facts (they're on the site now)**
- [ ] Your UNSW BC wording: "creator and sole manager" of @unswbadminton (bio and results section). Also confirm the bio and number boxes: "1.2M+ organic views" on @unswbadminton and "3+ years creating content". Make sure the club is happy for its Reels to be on your portfolio.
- [ ] UNSW view counts on the site: 200k, 168k, 149k, 116k (the 200k and 116k are from you). Your own page's reels show a video type instead of views, by choice.

**Contact**
- [x] `email`: leoxucontent@gmail.com (buttons open an email with the subject "UGC Collaboration Enquiry — Leo Xu")
- [ ] `tiktok`: handle without the @, or leave `""`

**Media**
- [x] Hero background: your Ironman bike photo (`assets/IMG_0123.jpg`), sharpened with the UltraSharp 4x AI upscaler (Upscayl model, run locally) and cropped to `assets/images/hero.webp` (desktop, 3200px) and `hero-mobile.webp` (phones).
- [x] Photo beside the bio: your graduation photo (`assets/IMG_2164.JPG`), cropped to `assets/images/portrait.webp`.
  To swap either, replace the file or change `hero.photo` / `hero.photoMobile` / `hero.introPhoto` in content.js.
- [x] UGC demos: Garmin, Quizlet, OpenArt, Krea AI, Beacon (web copies in `assets/videos/`, H.264 720p; your originals are in `source/videos/`, which you don't need to upload)
- [ ] Social share image → `assets/images/og.jpg` (1200×630). A frame of you from a reel works well.

**Why me? + contact photos** (`assets/images/`)
- [x] Why me? photos: your six photos from `assets/images/why me /`, cropped to 4:5 as `why-street`, `why-mahjong`, `why-kid`, `why-finish`, `why-mtr`, `why-hike` (.webp). The first three sit on the left, the last three on the right. Swap them in `why.photos`.
- [ ] "What I make" shows "Delivery is within 3–5 business days… raw footage, additional hooks and Spark Ads". Set `services.deliveryConfirmed: false` to hide it.
- [x] Contact sticker: your graduation photo cut out with macOS's built-in subject isolation, plus a white outline (`sticker.webp`).
- [ ] Read the Why me? copy (`why.paragraphs`) and make sure it sounds like you.

**Demo logo covers** (`assets/logos/`)
- [x] Garmin and Quizlet: Wikimedia Commons SVGs (Quizlet recoloured white on Quizlet blue). Krea: official press-kit icon. OpenArt: the wordmark from openart.ai.
- [ ] Beacon: no logo found. It's shown as the typed name "Beacon" until you add a logo file and set `cover` on the Beacon entry.
- Logos are trademarks of their owners. They're used here with the "Spec" tag and the not-affiliated note; keep both.

**Terms**
- [ ] `services.terms`: "Script, film and edit included. First draft in 3–5 days, 1 revision." Edit if needed, then set `confirmed: true`.

**Proof you can add later** (hidden while empty; real and approved only)
- [ ] `partners`, `testimonials`

**Launch**
- [x] `mode: "production"` (add `?mode=preview` to the URL to see placeholders while editing)
- [x] Live at https://kirion2k.github.io/ugc-portfolio/ (canonical, og:url and og:image in `index.html` point there; share image is `assets/images/og.jpg`). If you move to a custom domain, update those tags and `siteUrl`.
- [ ] Optional: delete the old AI-generated placeholder images `assets/1.jpg`–`9.jpg` and `assets/portrait.jpg`. Nothing uses them.

## Adding or swapping a video

1. Compress a vertical export (720p is plenty on a phone screen):
   ```sh
   ffmpeg -i input.mov -vf scale=720:-2 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 96k -movflags +faststart assets/videos/garmin.mp4
   ```
2. Thumbnail from a strong frame (change `-ss 3` to the second you want):
   ```sh
   ffmpeg -ss 3 -i assets/videos/garmin.mp4 -frames:v 1 -vf scale=540:-2 assets/thumbnails/garmin.webp
   ```
3. Fill the entry in `content.js`: `thumbnail`, `video`, `duration`, and for demos `status: "published"`. Add `views` and `link` (the Instagram URL) if it's been posted. They show as a view badge and an "Instagram" button in the player.
4. Keep `projectType: "spec"` unless a brand actually paid for it (`"commissioned"` shows a "Brand collab" tag).

The six current reels were downloaded from your public Instagram and re-encoded to 720p, about 46 MB in total. If you have the original exports, swapping them in will look sharper.

Safety nets: in production a tile only shows if it has a video. A tile whose file is missing on the server hides itself, a missing thumbnail falls back to a typeset tile, and a video that fails to load shows a message in the player.

## Publishing changes

The site is hosted on GitHub Pages from https://github.com/Kirion2k/ugc-portfolio (branch `main`). After editing:

```sh
cd ~/UGC-Portfolio
git add -A
git commit -m "Update portfolio"
git push
```

GitHub rebuilds the site in about a minute. `.gitignore` keeps `source/` (original videos), the original photos (`assets/IMG_*`, `assets/images/why me /`) and the old placeholder images off GitHub.
