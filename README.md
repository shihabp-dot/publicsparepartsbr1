# Public Spare Parts Br.1 website

## Put it online with GitHub Pages
1. Unzip the download.
2. Sign in at github.com, press **+** > **New repository**, name it (for example `public-spare-parts-br1`), choose **Public**, press **Create repository**.
3. Press **uploading an existing file**, select **all the files** from the unzipped folder (there are no sub-folders), then **Commit changes**.
4. Open **Settings > Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. After a few minutes your site is at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Change details later
- Staff and products: top of `script.js`.
- Add a missing staff photo: upload e.g. `staff-anzar.jpg` (portrait, 4:5) and add `photo:"staff-anzar.jpg"` to that person in `script.js`.
- Music: replace `bgm.mp3` with a file of the same name.

Suggestions and feedback go to publicbr1@proton.me through the visitor's own email app (change it in `script.js` and `index.html`).

Plugins used: GSAP + ScrollTrigger (animation), Swiper (sliders). Music starts after the visitor taps "Enter Shop" because phones block autoplay.
