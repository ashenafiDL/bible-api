import { openapi } from "@elysiajs/openapi";
import { Elysia } from "elysia";
import { bibleModule } from "./modules/bible";

const app = new Elysia()
	.use(openapi())
	.use(bibleModule)
	.listen(process.env.PORT ?? 4444);

console.log(
	`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
