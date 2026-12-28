// Runs the living iris (geometry in _config/living-iris.js) at about 30 frames a second.
// Stops off screen, in hidden tabs and under reduced motion. The light follows the pointer.
(function () {
	const svg = document.querySelector("[data-living-iris]");
	if (!svg) return;

	const part = (name) => svg.querySelector("[data-" + name + "]");
	const [inner, outer, pupil, glint, blink, lid] = ["inner", "outer", "pupil", "glint", "blink", "lid"].map(part);
	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
	const REST = [-0.34, -0.38];
	let aim = REST, x = REST[0], y = REST[1];
	let raf = 0, start = 0, last = 0, visible = true;

	function draw(t) {
		const f = irisFrame(t, x, y);
		inner.setAttribute("d", f.inner);
		outer.setAttribute("d", f.outer);
		pupil.setAttribute("r", f.pupil);
		glint.setAttribute("cx", f.glintX);
		glint.setAttribute("cy", f.glintY);
		blink.setAttribute("d", f.line);
		blink.setAttribute("opacity", f.blink);
		lid.setAttribute("d", f.lid);
	}

	function tick(now) {
		raf = requestAnimationFrame(tick);
		if (now - last < 33) return;
		last = now;
		x += (aim[0] - x) * 0.16;
		y += (aim[1] - y) * 0.16;
		draw((now - start) / 1000);
	}

	function update() {
		cancelAnimationFrame(raf);
		if (reduced.matches) {
			[x, y] = aim = REST;
			draw(null);
		} else if (visible) {
			start = start || performance.now();
			raf = requestAnimationFrame(tick);
		}
	}

	window.addEventListener("pointermove", (e) => {
		if (reduced.matches || !visible) return;
		const r = svg.getBoundingClientRect();
		const dx = e.clientX - (r.left + r.width / 2);
		const dy = e.clientY - (r.top + r.height / 2);
		const d = Math.hypot(dx, dy) || 1;
		const k = Math.min(1, d / 260) * 0.52;
		aim = [(dx / d) * k, (dy / d) * k];
	}, { passive: true });

	new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		update();
	}).observe(svg);
	reduced.addEventListener("change", update);
	update();
})();
