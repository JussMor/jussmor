import { DateTime } from "luxon";
import topics from "../_data/topics.js";

export default function(eleventyConfig) {
	eleventyConfig.addFilter("readableDate", (dateObj, format, zone) => {
		// Formatting tokens for Luxon: https://moment.github.io/luxon/#/formatting?id=table-of-tokens
		return DateTime.fromJSDate(dateObj, { zone: zone || "utc" }).toFormat(format || "dd LLLL yyyy");
	});

	eleventyConfig.addFilter("htmlDateString", (dateObj) => {
		// dateObj input: https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-date-string
		return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat('yyyy-LL-dd');
	});

	// Get the first `n` elements of a collection.
	eleventyConfig.addFilter("head", (array, n) => {
		if(!Array.isArray(array) || array.length === 0) {
			return [];
		}
		if( n < 0 ) {
			return array.slice(n);
		}

		return array.slice(0, n);
	});

	// Return the smallest number argument
	eleventyConfig.addFilter("min", (...numbers) => {
		return Math.min.apply(null, numbers);
	});

	// Return the keys used in an object
	eleventyConfig.addFilter("getKeys", target => {
		return Object.keys(target);
	});

	eleventyConfig.addFilter("filterTagList", function filterTagList(tags) {
		return (tags || []).filter(tag => ["all", "posts"].indexOf(tag) === -1);
	});

	eleventyConfig.addFilter("sortAlphabetically", strings =>
		(strings || []).sort((b, a) => b.localeCompare(a))
	);

	// Posts of one topic, in the order given
	eleventyConfig.addFilter("byTopic", (posts, slug) =>
		(posts || []).filter(post => post.data.topic === slug)
	);

	eleventyConfig.addFilter("topicLabel", slug =>
		topics.find(topic => topic.slug === slug)?.label
	);

	// [{ year, posts }], keeping the order given
	eleventyConfig.addFilter("groupByYear", posts => {
		const years = new Map();
		for(const post of posts || []) {
			const year = post.date.getUTCFullYear();
			if(!years.has(year)) years.set(year, []);
			years.get(year).push(post);
		}
		return Array.from(years, ([year, posts]) => ({ year, posts }));
	});

	eleventyConfig.addFilter("withoutUrl", (posts, url) =>
		(posts || []).filter(post => post.url !== url)
	);

	eleventyConfig.addFilter("firstSentence", text =>
		(text || "").match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text
	);
};
