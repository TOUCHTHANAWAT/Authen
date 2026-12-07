import { Elysia } from "elysia";
import { jwt } from "@elysiajs/jwt";
import { config } from "../config";

export const jwtPlugin = new Elysia({ name: "jwt-plugin" })
  .use(jwt({ name: "accessJwt", secret: config.accessSecret, exp: `${config.accessTtlSec}s` }))
  .use(jwt({ name: "refreshJwt", secret: config.refreshSecret, exp: `${config.refreshTtlSec}s` }));