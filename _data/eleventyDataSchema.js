import { z } from "zod";
import { fromZodError } from 'zod-validation-error';
import topics from "./topics.js";

const topic = z.enum(topics.map(({ slug }) => slug));

export default function(data) {
	const isPost = (data.tags || []).includes("posts");

	// Validate `draft` and `topic` front matter. Every post needs a topic:
	// the home page, the archive and the post header are all built from it.
	let result = z.object({
		draft: z.boolean().or(z.undefined()),
		topic: isPost ? topic : topic.optional(),
	}).safeParse(data);

	if(result.error) {
		throw fromZodError(result.error);
	}
}
