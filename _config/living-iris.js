// The living iris: pure geometry, shared by the build (still frame) and the browser.
// 60 rays in two rings. Each ray's length follows one of 15 levels of a slow waltz.
const INNER = [261.0, 250.0, 255.0, 252.9, 251.8, 256.3, 252.2, 269.5, 272.0, 249.1, 240.5, 236.0, 233.6, 232.6, 240.6, 245.7, 238.4, 242.7, 232.7, 206.6, 206.1, 221.4, 244.6, 237.7, 223.4, 229.7, 227.1, 215.5, 202.4, 194.1, 176.0, 194.1, 202.4, 215.5, 227.1, 229.7, 223.4, 237.7, 244.6, 221.4, 206.1, 206.6, 232.7, 242.7, 238.4, 245.7, 240.6, 232.6, 233.6, 236.0, 240.5, 249.1, 272.0, 269.5, 252.2, 256.3, 251.8, 252.9, 255.0, 250.0];
const OUTER = [364.1, 346.7, 363.7, 388.1, 400.0, 343.7, 349.0, 356.2, 356.1, 396.8, 367.9, 338.2, 368.1, 378.3, 370.9, 372.4, 357.0, 349.1, 358.2, 389.4, 387.1, 371.1, 320.0, 365.9, 377.0, 364.0, 379.8, 365.7, 341.9, 347.2, 381.1, 347.2, 341.9, 365.7, 379.8, 364.0, 377.0, 365.9, 320.0, 371.1, 387.1, 389.4, 358.2, 349.1, 357.0, 372.4, 370.9, 378.3, 368.1, 338.2, 367.9, 396.8, 356.1, 356.2, 349.0, 343.7, 400.0, 388.1, 363.7, 346.7];

const BEAT = 0.62; // seconds
const BAR = BEAT * 3;
const BLINK_EVERY = BAR * 8;
const SETTLE = 1.2; // seconds to ease from the still frame into the music

const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => {
	v = clamp(v);
	return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(2 - 2 * v, 3) / 2;
};
const noise = (a, b) => {
	const v = Math.sin(a * 127.1 + b * 311.7 + 7) * 43758.5453;
	return v - Math.floor(v);
};

// One large beat, two small ones. t === null is the still frame.
function level(t, band) {
	if (t === null) return 0.12 + 0.88 * noise(3, band + 1);
	let top = 0;
	const n = Math.floor(t / BEAT);
	for (let i = n; i > n - 3 && i >= 0; i--) {
		const u = t - i * BEAT;
		const big = i % 3 === 0;
		const hit = (big ? 1 : 0.62) * (0.2 + 0.8 * noise((i % 24) + 1, band + 1));
		top = Math.max(top, hit * clamp(u / 0.07) * Math.exp(-(big ? 2 : 3.2) * Math.max(0, u - 0.07)));
	}
	return top;
}

// t: seconds or null. x, y: where the light sits in the pupil, from -1 to 1.
export function irisFrame(t, x, y) {
	const live = t === null ? 0 : ease(t / SETTLE);
	const levels = Array.from({ length: 15 }, (_, band) => {
		const still = level(null, band);
		return live === 0 ? still : still + (level(t, band) - still) * live;
	});
	const pupil = 88 * (1 + 0.1 * live * Math.exp(-4 * ((t || 0) % BAR)));

	let inner = "";
	let outer = "";
	for (let i = 0; i < 60; i++) {
		const angle = (Math.PI * 2 * (i + 0.5)) / 60;
		const at = (r) => (500 + r * Math.cos(angle)).toFixed(1) + " " + (500 + r * Math.sin(angle)).toFixed(1);
		const m = i % 30;
		const len = 0.42 + 0.85 * levels[m < 15 ? 14 - m : m - 15];
		const r0 = 116 + (pupil - 76) * 0.95;
		const r1 = Math.max(r0 + 6, 116 + (INNER[i] - 126) * (0.45 + 0.55 * len));
		const r2 = r1 + 26;
		const r3 = r2 + (OUTER[i] - INNER[i] - 16) * Math.max(0.02, len * 1.25 - 0.25);
		inner += "M" + at(r0) + "L" + at(r1);
		outer += "M" + at(r2) + "L" + at(r3);
	}

	// The eye blinks once every eight bars
	const w = t === null ? 0 : (t % BLINK_EVERY) - (BLINK_EVERY - 0.62);
	const shut = ease(w / 0.17) * (1 - ease((w - 0.26) / 0.3));
	const open = (1 - shut) * (1 - shut);
	const mix = (a, b) => a + (b - a) * open;
	const a = mix(300, 1700);
	const up = 500 - mix(-70, 1700) * 1.33;
	const low = 500 + mix(78, 1700) * 1.33;
	const line = `M${500 - a} 500C${500 - a / 2} ${up} ${500 + a / 2} ${up} ${500 + a} 500`;

	return {
		inner,
		outer,
		pupil: pupil.toFixed(1),
		glintX: (500 + pupil * x).toFixed(1),
		glintY: (500 + pupil * y).toFixed(1),
		line,
		lid: `${line}C${500 + a / 2} ${low} ${500 - a / 2} ${low} ${500 - a} 500Z`,
		blink: clamp((shut - 0.72) / 0.23),
	};
}
