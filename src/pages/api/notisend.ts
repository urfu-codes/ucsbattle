import type { APIRoute } from "astro";
import { existsSync } from "node:fs";
import process, { env } from "node:process";

const defaultListId = "775637";
const contestListId = "775638";
const rateWindowMs = 60_000;
const emailWindowMs = 60 * 60_000;
const maxRequestsPerWindow = 30;
const maxRequestsPerEmail = 3;
const emailRequests = new Map<string, { count: number; resetAt: number }>();
let rateWindow = { count: 0, resetAt: 0 };

if (import.meta.env.DEV && !env.NOTISEND_TOKEN && existsSync(".env")) {
  process.loadEnvFile();
}

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  let body: { email?: unknown; list?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Некорректные данные" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const listId = body.list === "contest" ? contestListId : defaultListId;
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json(
      { message: "Укажите корректную почту" },
      { status: 400 },
    );
  }

  const now = Date.now();
  if (now >= rateWindow.resetAt)
    rateWindow = { count: 0, resetAt: now + rateWindowMs };
  for (const [key, limit] of emailRequests) {
    if (now >= limit.resetAt) emailRequests.delete(key);
  }

  const key = email.toLowerCase();
  const emailLimit = emailRequests.get(key);
  if (
    rateWindow.count >= maxRequestsPerWindow ||
    (emailLimit?.count ?? 0) >= maxRequestsPerEmail
  ) {
    return Response.json(
      { message: "Слишком много запросов" },
      { status: 429 },
    );
  }
  rateWindow.count += 1;
  emailRequests.set(key, {
    count: (emailLimit?.count ?? 0) + 1,
    resetAt: emailLimit?.resetAt ?? now + emailWindowMs,
  });

  if (!env.NOTISEND_TOKEN) {
    return Response.json(
      { message: "Подписка на рассылку временно недоступна" },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(
      `https://api.notisend.ru/v1/email/lists/${listId}/recipients`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.NOTISEND_TOKEN}`,
        },
        body: JSON.stringify({
          email,
          values: null,
          run_triggers: "trigger_fresh",
        }),
      },
    );
    return Response.json(
      { ok: response.ok },
      { status: response.ok ? 200 : 502 },
    );
  } catch {
    return Response.json(
      { message: "Не удалось подключиться к сервису рассылки" },
      { status: 502 },
    );
  }
};
