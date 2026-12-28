// Draws the link-preview image, public/img/social.png, from the brand shapes.
// Everything is a path, so no fonts are needed. Run: npm run social-image
// (sharp comes with @11ty/eleventy-img)
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { irisFrame } from "../_config/living-iris.js";
import metadata from "../_data/metadata.js";

const NIGHT = "#201F1B", IVORY = "#F8F5ED", AMBER = "#D98F45", GREEN = "#B3B687", PUPIL = "#0C0B09";
const { width, height } = metadata.socialImage;

const sprite = await readFile(new URL("../_includes/brand/sprite.svg", import.meta.url), "utf8");
const wordmark = sprite.match(/<symbol id="wordmark"[^>]*>(.*?)<\/symbol>/s)[1].replaceAll("currentColor", IVORY);

const iris = irisFrame(null, -0.34, -0.38);
const irisScale = 0.8;
const irisCenter = [1004, height / 2];

const markScale = 580 / 1014;
const markTop = (height - 516 * markScale) / 2;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
	<rect width="100%" height="100%" fill="${NIGHT}"/>
	<g transform="translate(${irisCenter}) scale(${irisScale}) translate(-500 -500)" fill="none" stroke-linecap="round">
		<path d="${iris.inner}" stroke="${AMBER}" stroke-width="13.6"/>
		<path d="${iris.outer}" stroke="${GREEN}" stroke-width="18.4"/>
		<circle cx="500" cy="500" r="${iris.pupil}" fill="${PUPIL}"/>
		<circle cx="${iris.glintX}" cy="${iris.glintY}" r="24" fill="${IVORY}"/>
	</g>
	<g transform="translate(72 ${markTop}) scale(${markScale})">${wordmark}</g>
</svg>`;

const file = new URL("../public/img/social.png", import.meta.url).pathname;
const { size } = await sharp(Buffer.from(svg)).png({ palette: true, colours: 128, compressionLevel: 9 }).toFile(decodeURIComponent(file));
console.log(`public/img/social.png: ${width} × ${height}, ${(size / 1024).toFixed(0)} KB`);
