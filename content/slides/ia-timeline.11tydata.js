// Data for /slides/ia-timeline/
// References are numbered IEEE-style by their order in `refs` (order of first appearance).

const refs = [
	{ id: "iana", text: 'Internet Assigned Numbers Authority, "Time Zone Database" (zones America/Guayaquil and America/New_York). [Online]. Available: https://www.iana.org/time-zones' },
	{ id: "swaa", text: 'J. M. Barrero, N. Bloom, and S. J. Davis, "Survey of Working Arrangements and Attitudes (SWAA)," WFH Research, 2025. [Online]. Available: https://wfhresearch.com/' },
	{ id: "chatgpt", text: 'K. Hu, "ChatGPT sets record for fastest-growing user base – analyst note," <i>Reuters</i>, Feb. 2, 2023.' },
	{ id: "gpt4", text: 'OpenAI, "GPT-4 technical report," arXiv:2303.08774, 2023.' },
	{ id: "gpt4o", text: 'OpenAI, "Hello GPT-4o," May 13, 2024. [Online]. Available: https://openai.com/index/hello-gpt-4o/' },
	{ id: "o1", text: 'OpenAI, "Learning to reason with LLMs," Sep. 12, 2024. [Online]. Available: https://openai.com/index/learning-to-reason-with-llms/' },
	{ id: "sora", text: 'OpenAI, "Video generation models as world simulators," Feb. 15, 2024. [Online]. Available: https://openai.com/index/video-generation-models-as-world-simulators/' },
	{ id: "claudecode", text: 'Anthropic, "Claude 3.7 Sonnet and Claude Code," Feb. 24, 2025. [Online]. Available: https://www.anthropic.com/news/claude-3-7-sonnet' },
	{ id: "rosenblatt", text: 'F. Rosenblatt, "The perceptron: A probabilistic model for information storage and organization in the brain," <i>Psychol. Rev.</i>, vol. 65, no. 6, pp. 386–408, 1958.' },
	{ id: "backprop", text: 'D. E. Rumelhart, G. E. Hinton, and R. J. Williams, "Learning representations by back-propagating errors," <i>Nature</i>, vol. 323, pp. 533–536, 1986.' },
	{ id: "gpt3", text: 'T. B. Brown <i>et al.</i>, "Language models are few-shot learners," in <i>Proc. NeurIPS</i>, 2020, pp. 1877–1901.' },
	{ id: "gpt35", text: 'OpenAI, "Models: GPT-3.5 Turbo," OpenAI Platform documentation, 2023. [Online]. Available: https://platform.openai.com/docs/models' },
	{ id: "gemini", text: 'S. Pichai and D. Hassabis, "Our next-generation model: Gemini 1.5," Google, Feb. 15, 2024.' },
	{ id: "cot", text: 'J. Wei <i>et al.</i>, "Chain-of-thought prompting elicits reasoning in large language models," in <i>Proc. NeurIPS</i>, 2022.' },
	{ id: "artifacts", text: 'Anthropic, "Claude 3.5 Sonnet," Jun. 20, 2024. [Online]. Available: https://www.anthropic.com/news/claude-3-5-sonnet' },
	{ id: "canvas", text: 'OpenAI, "Introducing canvas," Oct. 3, 2024. [Online]. Available: https://openai.com/index/introducing-canvas/' },
	{ id: "dalle2", text: 'A. Ramesh, P. Dhariwal, A. Nichol, C. Chu, and M. Chen, "Hierarchical text-conditional image generation with CLIP latents," arXiv:2204.06125, 2022.' },
	{ id: "veo3", text: 'Google DeepMind, "Veo 3," Google I/O, May 20, 2025. [Online]. Available: https://deepmind.google/models/veo/' },
	{ id: "computeruse", text: 'Anthropic, "Introducing computer use, a new Claude 3.5 Sonnet, and Claude 3.5 Haiku," Oct. 22, 2024.' },
	{ id: "o1card", text: 'OpenAI, "OpenAI o1 system card," Dec. 5, 2024. [Online]. Available: https://openai.com/index/openai-o1-system-card/' },
	{ id: "opus4card", text: 'Anthropic, "System card: Claude Opus 4 &amp; Claude Sonnet 4," May 2025. [Online]. Available: https://www.anthropic.com/claude-4-system-card' },
	{ id: "mythoscard", text: 'Anthropic, "System card: Claude Mythos Preview," Apr. 7, 2026, Sec. 4.1.1. [Online]. Available: https://www.anthropic.com/claude-mythos-preview-system-card' },
	{ id: "glasswing", text: 'Anthropic, "Project Glasswing: Securing critical software for the AI era," Apr. 7, 2026. [Online]. Available: https://www.anthropic.com/glasswing' },
	{ id: "imo", text: 'T. Luong and E. Lockhart, "Advanced version of Gemini with Deep Think officially achieves gold-medal standard at the International Mathematical Olympiad," Google DeepMind, Jul. 21, 2025.' },
	{ id: "erdos", text: '"OpenAI\'s \'embarrassing\' math," <i>TechCrunch</i>, Oct. 19, 2025. [Online]. Available: https://techcrunch.com/2025/10/19/openais-embarrassing-math/' },
	{ id: "navier", text: 'OpenAI, "On the Navier–Stokes Millennium Prize Problem," Sep. 8, 2026. [Online]. Available: https://openai.com/index/navier-stokes-solution/' },
	{ id: "elpais", text: '"OpenAI corrige de tapadillo su prueba del milenio para citar a los matemáticos clave que ninguneó al anunciar el descubrimiento," <i>El País</i>, Sep. 10, 2026.' },
	{ id: "clay", text: 'Clay Mathematics Institute, "Millennium Problems: Rules." [Online]. Available: https://www.claymath.org/millennium-problems/rules/' },
	{ id: "copilot", text: 'S. Peng, E. Kalliamvakou, P. Cihon, and M. Demirer, "The impact of AI on developer productivity: Evidence from GitHub Copilot," arXiv:2302.06590, 2023.' },
	{ id: "scribes", text: 'A. A. Tierney <i>et al.</i>, "Ambient artificial intelligence scribes to alleviate the burden of clinical documentation," <i>NEJM Catalyst</i>, vol. 5, no. 3, 2024.' },
	{ id: "avianca", text: '<i>Mata v. Avianca, Inc.</i>, 678 F. Supp. 3d 443 (S.D.N.Y. 2023).' },
	{ id: "wef", text: 'World Economic Forum, "The future of jobs report 2025," Geneva, Switzerland, Jan. 2025.' },
];

// IEEE in-text citation: cite("gpt4", "o1") or cite(["gpt4", "o1"]) → "[2], [4]"
function cite(...ids) {
	return ids
		.flat()
		.map((id) => {
			const i = refs.findIndex((r) => r.id === id);
			if (i < 0) throw new Error(`Unknown reference id: ${id}`);
			return `<span class="cite">[${i + 1}]</span>`;
		})
		.join(" ");
}

const timeline = [
	{ year: 2022, icon: "💬", title: "ChatGPT", desc: "Chatear con una IA se vuelve normal.", refs: ["chatgpt"] },
	{ year: 2023, icon: "👀", title: "Ve imágenes", desc: "Entiende fotos, gráficas y apuntes.", refs: ["gpt4"] },
	{ year: 2024, icon: "🧠", title: "Habla y piensa", desc: "Voz en tiempo real, razona paso a paso y crea video.", refs: ["gpt4o", "o1", "sora"] },
	{ year: 2025, icon: "🤖", title: "Agentes", desc: "Hace tareas completas: investiga, programa, prueba.", refs: ["claudecode"] },
	{ year: 2026, icon: "🎓", title: "Tú", desc: "Eliges una carrera en la que la IA ya está presente.", refs: [] },
];

// Each square = the context of 2023 (4,096 tokens). 1,000,000 / 4,096 ≈ 244.
const contextSquares = Math.round(1_000_000 / 4096);

const professions = [
	{ icon: "💻", name: "Programación", before: "Escribir cada línea de código a mano.", now: "La IA escribe; tú diriges y revisas. Tareas 55.8% más rápidas.", refs: ["copilot"] },
	{ icon: "🩺", name: "Medicina", before: "Escribir notas en la computadora durante la consulta.", now: "La IA escucha y redacta la nota. El médico revisa y mira al paciente.", refs: ["scribes"] },
	{ icon: "🎨", name: "Diseño", before: "Cada boceto, uno por uno.", now: "20 ideas en minutos. Tu trabajo: elegir y mejorar la mejor.", refs: [] },
	{ icon: "⚖️", name: "Derecho", before: "Leer miles de páginas de documentos.", now: "La IA resume. El abogado verifica: a veces inventa casos.", refs: ["avianca"] },
	{ icon: "📣", name: "Marketing", before: "Escribir cada anuncio desde cero.", now: "La IA crea versiones; tú defines la estrategia y la marca.", refs: [] },
	{ icon: "🎬", name: "Video", before: "Grabar todo y editar cuadro por cuadro.", now: "Video desde texto, con sonido. El valor está en la historia.", refs: ["sora", "veo3"] },
];

// Neural network diagram (slide "Cómo funciona"): 3 inputs → 4 hidden → 2 outputs.
// Weights are illustrative; sign sets the color, magnitude sets the thickness.
const nnLayers = [
	{ x: 150, ys: [60, 135, 210] },
	{ x: 290, ys: [36, 101, 166, 231] },
	{ x: 420, ys: [95, 175] },
];
const nnWeights = [
	[[0.8, -0.4, 0.6, 0.2], [0.6, 0.7, -0.3, 0.5], [-0.9, 0.3, -0.7, -0.2]],
	[[0.9, -0.6], [0.4, -0.2], [0.7, -0.8], [-0.3, 0.6]],
];
const nn = {
	inputs: [
		{ y: 60, label: "👂 orejas puntiagudas" },
		{ y: 135, label: "〰️ bigotes" },
		{ y: 210, label: "🔊 ladra" },
	],
	outputs: [
		{ y: 95, label: "🐱 gato 92%" },
		{ y: 175, label: "🐶 perro 8%" },
	],
	neurons: nnLayers.flatMap((l, li) => l.ys.map((y) => ({ x: l.x, y, layer: li }))),
	edges: nnWeights.flatMap((m, li) =>
		m.flatMap((row, i) =>
			row.map((w, j) => ({
				x1: nnLayers[li].x, y1: nnLayers[li].ys[i],
				x2: nnLayers[li + 1].x, y2: nnLayers[li + 1].ys[j],
				layer: li,
				sign: w >= 0 ? "pos" : "neg",
				width: (0.8 + Math.abs(w) * 2.4).toFixed(2),
			}))
		)
	),
};

// Sigmoid σ(x) = 1 / (1 + e^-x), plotted for x ∈ [-6, 6] in a 200×80 box
const sigmoid = (x) => 1 / (1 + Math.exp(-x));
const sx = (x) => ((x + 6) / 12) * 200;
const sy = (v) => 75 - v * 70;
const sigmoidPath = Array.from({ length: 49 }, (_, k) => {
	const x = -6 + k * 0.25;
	return `${k ? "L" : "M"}${sx(x).toFixed(1)} ${sy(sigmoid(x)).toFixed(1)}`;
}).join(" ");
// Worked example: x = (1, 1, 0), w = (0.8, 0.6, -0.9), b = -0.5 → z = 0.9
const neuronZ = 1 * 0.8 + 1 * 0.6 + 0 * -0.9 - 0.5;
const neuron = {
	z: neuronZ.toFixed(1),
	y: sigmoid(neuronZ).toFixed(2),
	pct: Math.round(sigmoid(neuronZ) * 100),
	dotX: sx(neuronZ).toFixed(1),
	dotY: sy(sigmoid(neuronZ)).toFixed(1),
};

// ── Dot map of the Americas (remote-work slide) ─────────────────────────────
// Land as longitude intervals per 2.5° latitude band (hand-traced, approximate).
// Coordinates: x = lon + 170, y = 75 - lat (equirectangular, 1 unit = 1°).
const LAND = [
	[70, [[-162, -141], [-128, -80], [-55, -25]]],
	[67.5, [[-165, -82], [-75, -62], [-53, -30]]],
	[65, [[-166, -85], [-75, -63], [-52, -38]]],
	[62.5, [[-165, -94], [-78, -70], [-50, -42]]],
	[60, [[-162, -94], [-77, -65], [-46, -43]]],
	[57.5, [[-158, -154], [-135, -93], [-77, -62]]],
	[55, [[-131, -60]]],
	[52.5, [[-128, -56]]],
	[50, [[-127, -64], [-59, -53]]],
	[47.5, [[-124, -60], [-59, -53]]],
	[45, [[-124, -64]]],
	[42.5, [[-124, -70]]],
	[40, [[-124, -74]]],
	[37.5, [[-122.5, -76]]],
	[35, [[-120.5, -76]]],
	[32.5, [[-117, -80]]],
	[30, [[-115, -81]]],
	[27.5, [[-114.5, -112.5], [-111, -97.5], [-82.5, -80]]],
	[25, [[-112, -110.5], [-108, -97.5], [-81, -80.2]]],
	[22.5, [[-105.5, -97.8], [-90.5, -87], [-84, -75]]],
	[20, [[-105.5, -96.5], [-91, -87], [-77, -68.5]]],
	[17.5, [[-101.5, -88], [-78.3, -76.3]]],
	[15, [[-92.5, -83.2]]],
	[12.5, [[-87.5, -83.5], [-72.5, -70.5]]],
	[10, [[-85.8, -83], [-76, -61]]],
	[7.5, [[-82, -77.5], [-77.5, -58]]],
	[5, [[-77.5, -51.5]]],
	[2.5, [[-79, -50]]],
	[0, [[-91.5, -89.5], [-80.5, -49.5]]],
	[-2.5, [[-81, -41]]],
	[-5, [[-81.2, -35.5]]],
	[-7.5, [[-79.6, -34.8]]],
	[-10, [[-78.2, -36]]],
	[-12.5, [[-77, -38]]],
	[-15, [[-75.5, -39]]],
	[-17.5, [[-71.5, -39.3]]],
	[-20, [[-70.2, -40.5]]],
	[-22.5, [[-70.3, -42]]],
	[-25, [[-70.5, -47.5]]],
	[-27.5, [[-70.9, -48.5]]],
	[-30, [[-71.5, -50.5]]],
	[-32.5, [[-71.6, -52.5]]],
	[-35, [[-72.2, -57]]],
	[-37.5, [[-73.5, -57.5]]],
	[-40, [[-73.8, -62]]],
	[-42.5, [[-74, -64]]],
	[-45, [[-75, -66.5]]],
	[-47.5, [[-75.5, -65.8]]],
	[-50, [[-75.5, -68.5]]],
	[-52.5, [[-74.5, -68.5]]],
	[-55, [[-70, -66]]],
];
const STEP = 2.5;
const px = (lon) => +(lon + 170).toFixed(2);
const py = (lat) => +(75 - lat).toFixed(2);
const mapDots = LAND.flatMap(([lat, spans], row) => {
	const offset = row % 2 ? STEP / 2 : 0; // hex-style stagger
	const dots = [];
	for (let lon = -170 + offset; lon <= -20; lon += STEP) {
		if (spans.some(([w, e]) => lon >= w - 0.9 && lon <= e + 0.9)) {
			dots.push({ x: px(lon), y: py(lat), d: row }); // d = row, drives the reveal wave
		}
	}
	return dots;
});

// Home dot sits on Quito. tz = difference vs. Ecuador (UTC−5, no DST) during US standard time.
const home = { name: "Ecuador", lon: -78.5, lat: -0.2 };
const hubs = [
	{ name: "San Francisco", lon: -122.4, lat: 37.8, tz: "−3 h", anchor: "end", dx: -2.2, dy: 1.2 },
	{ name: "Austin", lon: -97.7, lat: 30.3, tz: "−1 h", anchor: "end", dx: -2.2, dy: 1.2 },
	{ name: "Toronto", lon: -79.4, lat: 43.7, tz: "= hora", anchor: "end", dx: -2, dy: -2 },
	{ name: "Nueva York", lon: -74.0, lat: 40.7, tz: "= hora", anchor: "start", dx: 2.2, dy: 1.2 },
	{ name: "Miami", lon: -80.2, lat: 25.8, tz: "= hora", anchor: "start", dx: 2.2, dy: 1.2 },
];
// Curved arc from home to each hub (quadratic Bézier bowed to the left)
const arcs = hubs.map((h, i) => {
	const x1 = px(home.lon), y1 = py(home.lat), x2 = px(h.lon), y2 = py(h.lat);
	const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
	const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
	const bow = 0.22 * len;
	const cx = mx - (dy / len) * bow, cy = my + (dx / len) * bow;
	return { ...h, i, x: x2, y: y2, d: `M${x1} ${y1} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}` };
});
const map = { dots: mapDots, home: { ...home, x: px(home.lon), y: py(home.lat) }, arcs };

export default {
	layout: "layouts/slides.njk",
	permalink: "/slides/ia-timeline/",
	title: "La IA y tu futuro",
	description: "Diapositivas para estudiantes de secundaria: qué puede hacer hoy la IA y cómo cambia las carreras.",
	lang: "es",
	refs,
	cite,
	timeline,
	contextSquares,
	professions,
	nn,
	map,
	sigmoidPath,
	neuron,
};
