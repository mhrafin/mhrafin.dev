import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "mhrafin-dev",
		compatibilityDate: "2026-12-20",

		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		domains: [
			"mhrafin.dev",
			"www.mhrafin.dev"
		],
		env: {
			FROM_EMAIL: bindings.text("rafin@contact.mhrafin.dev"),
			TO_EMAIL: bindings.text("subject.raf@gmail.com"),
			RESEND_API_KEY: bindings.secret(),
		},
		observability: {
			"enabled": true
		},
		workersDev: false,
		previewUrls: false
	},
});
