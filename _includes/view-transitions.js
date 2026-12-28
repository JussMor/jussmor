// Cross-page view transitions. Runs in the head: `pagereveal` fires before deferred scripts do.
// Sets the direction, and names the parts that turn into each other: a post's title, and the iris.
// A post header and the About portrait carry their names in CSS. Lists and the home page can hold
// several candidates, so the right one is named here, for one transition only.
(function () {
	const root = document.documentElement;
	const SIZE = "vt-title-size";
	let clicked = null;
	let named = [];

	const path = (url) => new URL(url, location.href).pathname;
	const find = (selector) => document.querySelector(selector);

	function level(url) {
		const p = path(url);
		if (p.startsWith("/about/")) return 3;
		return /^\/(insights|tags)\//.test(p) ? 2 : 1;
	}
	function setDirection(transition, from, to) {
		const step = level(to) - level(from);
		if (step) transition.types.add(step > 0 ? "forward" : "backward");
	}

	function onScreen(el) {
		if (!el) return false;
		const r = el.getBoundingClientRect();
		return r.width > 0 && r.bottom > 0 && r.top < innerHeight;
	}
	function setName(el, name) {
		el.style.viewTransitionName = name;
		named.push(el);
	}
	function reset() {
		named.forEach((el) => (el.style.viewTransitionName = ""));
		named = [];
	}

	// Names this page's side of the pair for a transition to or from `other`. Returns the title.
	function pair(other, link) {
		reset();
		const target = path(other);
		const scope = link && link.closest(".latest, .topic-column");
		const cards = Array.from(document.querySelectorAll("[data-post-title]"))
			.filter((el) => path(el.dataset.postTitle) === target && onScreen(el));
		const card = cards.find((el) => scope && scope.contains(el)) || cards[0];

		const heading = find(".post-header h1");
		if (heading && (card || !onScreen(heading))) setName(heading, "none");
		if (card) setName(card, "post-title");

		const own = find(".post-header .iris-looking, .about-hero .portrait");
		if (own) {
			if (!onScreen(own)) setName(own, "none");
		} else if (card || target === "/about/") {
			const section = card && card.closest(".latest, .topic-column");
			const iris = [
				section && section.querySelector(".iris-mark"),
				!card && find(".intro .portrait"),
				find("[data-living-iris]"),
			].find((el) => el && onScreen(el));
			if (iris) setName(iris, "iris");
		}
		return card || heading;
	}
	const fontSize = (el) => (el ? parseFloat(getComputedStyle(el).fontSize) : 0);

	addEventListener("click", (e) => {
		clicked = e.target.closest ? e.target.closest("a[href]") : null;
	}, true);

	addEventListener("pageswap", (e) => {
		if (!e.viewTransition || !e.activation || !e.activation.entry) return;
		const to = e.activation.entry.url;
		setDirection(e.viewTransition, location.href, to);
		try { sessionStorage.setItem(SIZE, fontSize(pair(to, clicked))); } catch { /* storage is off */ }
		clicked = null;
	});

	addEventListener("pagereveal", (e) => {
		reset(); // a page restored by the back button still has its old names
		const from = window.navigation && navigation.activation && navigation.activation.from;
		if (!e.viewTransition || !from || !from.url) return;
		setDirection(e.viewTransition, from.url, location.href);
		const size = fontSize(pair(from.url));
		let before = 0;
		try { before = parseFloat(sessionStorage.getItem(SIZE)); } catch { /* storage is off */ }
		root.style.setProperty("--title-ratio", size && before ? (before / size).toFixed(3) : 1);
		e.viewTransition.finished.finally(reset);
	});
})();
