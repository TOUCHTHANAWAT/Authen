import { Elysia, StatusMap } from "elysia";

const RESET = "\x1b[0m";

function statusColor(code: number) {
  if (code >= 500) return "\x1b[41;97m"; // แดง
  if (code >= 400) return "\x1b[43;30m"; // เหลือง
  if (code >= 300) return "\x1b[46;30m"; // ฟ้า
  return "\x1b[42;30m"; // เขียว
}

const pad = (n: number) => String(n).padStart(2, "0");

function timestamp() {
  const d = new Date();
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} - ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function duration(ms: number) {
  if (ms < 1) return `${(ms * 1000).toFixed(0)}µs`;
  if (ms < 1000) return `${ms.toFixed(2)}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export const logger = new Elysia({ name: "logger" })

  .derive({ as: "global" }, () => ({ reqStart: performance.now() }))

  .onError({ as: "global" }, ({ code, error, request, path }) => {
    if (code === "VALIDATION" || code === "NOT_FOUND") return;
    console.error(
      `[ERROR] ${request.method} ${path}`,
      (error as any)?.cause ?? error
    );
  })

  .onAfterResponse(
    { as: "global" },
    ({ request, path, set, reqStart, server }) => {
      const raw = set.status ?? 200;
      const code =
        typeof raw === "number"
          ? raw
          : StatusMap[raw as keyof typeof StatusMap] ?? 200;

      const ip = server?.requestIP(request)?.address ?? "-";
      const ms = duration(performance.now() - reqStart);

      console.log(
        `[API] ${timestamp()} |${statusColor(code)} ${code} ${RESET}| ${ms.padStart(
          9
        )} | ${ip.padEnd(15)} | ${request.method.padEnd(6)} ${path}`
      );
    }
  );