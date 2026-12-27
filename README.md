# Loopberry Studio

Open `index.html` to start designing with the 72 matching packaging sets. Fonts, illustrations and icons are embedded, so the editor also works offline.

## Choosing pieces

Check the items you want to include in the editor. Click a name to edit it. You can also select items and set copy counts in **Print sheet**.

## Using your own images

Select a piece and choose **Assets** beside **Add text**. Upload one image to place it immediately, or choose several files and then click a thumbnail. You can also drop files onto a piece. Open **Assets** on another piece to use the same image again.

Drag an image to move it. Select it on the canvas or in **Layers** to adjust its size, angle, position and opacity. The replace button swaps just that placement. The trash button removes a placement. To remove a file from the library, first remove all its placements, then use the trash button on its thumbnail.

Loopberry accepts PNG, JPG, WebP and self-contained static SVG files up to 10 MB each. It processes files in the browser. Large images may be resized or compressed. SVGs above about 380 KB are converted to raster images. A design holds up to 32 images within 2 MiB of encoded data. The library shows how much space is used.

**Save design** downloads a backup containing the whole library, including unused files. Remove unused images before sharing if you want to keep them private. Printed sheets and exported SVGs only include the images placed on the respective pieces. Keep the downloaded backup in case browser storage fills up or is cleared.

## Matching widths and comparing sizes

New sets start with an 8 × 3 cm top banner and an 8 × 10 cm back card. **Link banner and back card widths** is on by default. Change either width to update both. To use different widths, turn the link off under **Dimensions**. Turning the link back on copies the back card width to the banner.

The studio draws all pieces at the same scale. When the widths match, the banner sits directly above the back card. Use **Fit to workspace** after zooming to see the set. On small screens, scroll down to see the envelope or choose **Envelope**.

## Making an envelope

Select **Envelope** and choose horizontal or vertical. Width and height describe the finished pocket. Allow some extra space around your insert. The unfolded size includes both glue tabs, the back panel and the flap.

New envelopes start at 8.8 × 10.8 cm to allow 4 mm on each side of the standard back card. Envelope dimensions stay independent when you resize the cards. Use **Folded view** beside the zoom controls to compare the front with the rest of the set. Turn it off to see the cut outline, folds and glue tabs again. Export and print always include the full unfolded pattern.

Print at 100% with page scaling off. Cut the solid outline and the thumb notch, then crease the four blue dashed seams. Leave the inset decorative stitching flat. Turn the printed side face down, fold in the striped tabs, and apply glue only to those tabs. Fold the lower panel up onto the tabs. Press the edges and let the glue dry before inserting a card and closing the flap.

## GitHub Pages

Put the contents of this folder in the repository's publishing folder, with `index.html` at its top level. The site is already built. Keep `.nojekyll` with it when using Git.

## Moving saved designs

Drafts and saved designs live in the browser under the address where you created them. On the original site, use **Save design** to download a backup of each design you want to keep. On the new site, use **Open design** to import each backup. Keep these files outside the published folder.

## Editing the source

The editable files are in `src`. The homepage and templates are in `src/home.js` and `src/home.css`. To regenerate `index.html` after editing the source, run `node src/build.cjs` from this folder. All required assets and their licenses are included in `src/assets`.

