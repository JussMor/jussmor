// Archive filter. The topic lives in the URL (?topic=ai), so a filtered view can be linked.
(function () {
	const group = document.querySelector(".archive-filters");
	if (!group) return;
	const buttons = Array.from(group.querySelectorAll("[data-filter]"));

	function show(topic) {
		if (!buttons.some((b) => b.dataset.filter === topic)) topic = "all";
		buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === topic)));
		document.querySelectorAll(".archive-year").forEach((year) => {
			let any = false;
			year.querySelectorAll("[data-topic]").forEach((row) => {
				row.hidden = topic !== "all" && row.dataset.topic !== topic;
				any = any || !row.hidden;
			});
			year.hidden = !any;
		});
		return topic;
	}

	// Glides the rows into place where the browser can; see css/archive.css
	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
	const canGlide = "ViewTransition" in window && "types" in ViewTransition.prototype;
	function filter(topic) {
		if (!canGlide || reduced.matches) return show(topic);
		const glide = document.startViewTransition({ update: () => { show(topic); }, types: ["filter"] });
		glide.ready.catch(() => {}); // a quick second click skips the first glide
	}

	group.addEventListener("click", (e) => {
		const button = e.target.closest("[data-filter]");
		if (!button) return;
		const topic = button.dataset.filter;
		filter(topic);
		const url = new URL(location.href);
		if (topic === "all") url.searchParams.delete("topic");
		else url.searchParams.set("topic", topic);
		history.replaceState(history.state, "", url);
	});

	show(new URLSearchParams(location.search).get("topic") || "all");
	group.hidden = false;
})();
