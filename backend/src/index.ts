import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { config } from "./config";
import { authModule } from "./modules/auth";
import { logger } from "./plugins/logger";

new Elysia()
  .use(logger)
  .use(cors({ origin: config.frontendUrl, credentials: true }))
  .use(authModule)
  .listen(4000);

console.log("API running on http://localhost:4000");