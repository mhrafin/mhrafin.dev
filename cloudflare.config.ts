import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "mhrafin-dev",
		compatibilityDate: "2026-12-20",
		// compatibilityFlags: [
		// 	"nodejs_compat",
		// 	"global_fetch_strictly_public",
		// ],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		// domains: [
		// 	"mhrafin.dev",
		// ],
		env: {
			FROM_EMAIL: bindings.text("rafin@contact.mhrafin.dev"),
			TO_EMAIL: bindings.text("subject.raf@gmail.com"),
			RESEND_API_KEY: bindings.secret(),
			// SESSION: bindings.kv({
			// 	id: "6cbea1e87b474ccb91bec7b40c30f47d",
			// }),
			// ASSETS: bindings.assets(),
		},
		observability: {
			"logs": {
				"enabled": true,
				"invocationLogs": true,
				"persist": true
			}
		},
		workersDev: false,
		previewUrls: false
	},
});
