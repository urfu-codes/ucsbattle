import type { APIRoute } from "astro";

export const prerender = false;

const formUrl = "https://b24-ou0cq8.bitrix24site.ru/ucsbattle-2026/";
const endpoint =
  "https://b24-1zqev8.bitrix24.ru/bitrix/services/main/ajax.php?action=crm.site.form.fill";

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { message: "Некорректные данные формы" },
      { status: 400 },
    );
  }

  const fields = [
    "lastName",
    "firstName",
    "middleName",
    "email",
    "phone",
    "city",
    "education",
  ] as const;
  const values = Object.fromEntries(
    fields.map((field) => [
      field,
      typeof body[field] === "string" ? body[field].trim() : "",
    ]),
  );
  if (
    !values.lastName ||
    !values.firstName ||
    !values.email ||
    values.email.length > 254 ||
    !/^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/.test(values.email) ||
    (values.phone && !/^\+7\d{10}$/.test(values.phone)) ||
    fields.some((field) => values[field].length > 250) ||
    body.personalConsent !== "on" ||
    body.marketingConsent !== "on"
  ) {
    return Response.json(
      { message: "Проверьте заполнение полей и согласие на обработку данных" },
      { status: 400 },
    );
  }

  const now = Math.floor(Date.now() / 1000);
  const bitrixValues = {
    CONTACT_LAST_NAME: [values.lastName],
    CONTACT_NAME: [values.firstName],
    CONTACT_SECOND_NAME: [values.middleName],
    CONTACT_EMAIL: [values.email],
    CONTACT_PHONE: values.phone ? [values.phone] : [],
    CONTACT_ADDRESS: [values.city],
    CONTACT_UF_CRM_CONTACT_1710477704937: [values.education],
  };
  const trace = {
    url: formUrl,
    ref: "https://b24-1zqev8.bitrix24.ru/",
    device: { isMobile: false },
    tags: { ts: now, list: {}, gclid: null },
    client: {},
    pages: { list: [[formUrl, now, "Киберучения"]] },
    gid: crypto.randomUUID(),
    previous: { list: [] },
  };
  const payload = new URLSearchParams({
    values: JSON.stringify(bitrixValues),
    properties: "{}",
    consents: JSON.stringify({ AGREEMENT_1: "Y" }),
    recaptcha: "undefined",
    timeZoneOffset: String(new Date().getTimezoneOffset()),
    id: "117",
    sec: "l2ycw2",
    lang: "ru",
    trace: JSON.stringify(trace),
    entities: "[]",
    security_sign: "undefined",
  });

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      },
      body: payload,
    });
    const result = await response.json();
    if (
      !response.ok ||
      result.ok === false ||
      result.status === "error" ||
      result.error ||
      (Array.isArray(result.errors) && result.errors.length > 0)
    ) {
      return Response.json(
        { message: "Битрикс не принял заявку. Попробуйте ещё раз." },
        { status: 502 },
      );
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { message: "Не удалось связаться с сервисом регистрации" },
      { status: 502 },
    );
  }
};
