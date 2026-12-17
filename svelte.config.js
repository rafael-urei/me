import adapter from "@sveltejs/adapter-static";

const config = {
	compilerOptions: {
		runes: ({ filename }) =>
			filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
	},
	kit: {
		adapter: adapter({
			fallback: "200.html",
		}),
		paths: {
			base: "",
			assets: "",
		},
		prerender: {
			// The language switcher navigates with goto(), so the crawler never
			// finds the /en pages on its own: list them explicitly.
			entries: ["*", "/en", "/en/projects"],
		},
	},
};

export default config;
