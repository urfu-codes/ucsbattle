import type { APIRoute } from "astro";

export const prerender = false;

const formUrl = "https://b24-ou0cq8.bitrix24site.ru/cybercontest/";
const endpoint =
  "https://b24-1zqev8.bitrix24.ru/bitrix/services/main/ajax.php?action=crm.site.form.fill";
const teamField = "CONTACT_UF_CRM_CONTACT_1706241904722";
const teamNameField = "CONTACT_UF_CRM_CONTACT_1706241578607";
const participantFields = [
  {
    fullName: "CONTACT_UF_CRM_CONTACT_1756023158115",
    email: "CONTACT_UF_CRM_CONTACT_1706242013277",
    phone: "CONTACT_UF_CRM_CONTACT_1706242027921",
    telegram: "CONTACT_UF_CRM_CONTACT_1721282464609",
    city: "CONTACT_UF_CRM_CONTACT_1721282587481",
    education: "CONTACT_UF_CRM_CONTACT_1706241951310",
  },
  {
    fullName: "CONTACT_UF_CRM_CONTACT_1706242210026",
    email: "CONTACT_UF_CRM_CONTACT_1706242310680",
    phone: "CONTACT_UF_CRM_CONTACT_1706242330223",
    telegram: "CONTACT_UF_CRM_CONTACT_1721282485330",
    city: "CONTACT_UF_CRM_CONTACT_1721282600275",
    education: "CONTACT_UF_CRM_CONTACT_1706242287483",
  },
  {
    fullName: "CONTACT_UF_CRM_CONTACT_1706242390913",
    email: "CONTACT_UF_CRM_CONTACT_1706242474689",
    phone: "CONTACT_UF_CRM_CONTACT_1706242488374",
    telegram: "CONTACT_UF_CRM_CONTACT_1721282499975",
    city: "CONTACT_UF_CRM_CONTACT_1721282613691",
    education: "CONTACT_UF_CRM_CONTACT_1706242447940",
  },
  {
    fullName: "CONTACT_UF_CRM_CONTACT_1706242505046",
    email: "CONTACT_UF_CRM_CONTACT_1706242587586",
    phone: "CONTACT_UF_CRM_CONTACT_1706242600905",
    telegram: "CONTACT_UF_CRM_CONTACT_1721282515443",
    city: "CONTACT_UF_CRM_CONTACT_1721282627835",
    education: "CONTACT_UF_CRM_CONTACT_1706242559428",
  },
  {
    fullName: "CONTACT_UF_CRM_CONTACT_1706242615881",
    email: "CONTACT_UF_CRM_CONTACT_1706242722061",
    phone: "CONTACT_UF_CRM_CONTACT_1706242735783",
    telegram: "CONTACT_UF_CRM_CONTACT_1721282533603",
    city: "CONTACT_UF_CRM_CONTACT_1721282639389",
    education: "CONTACT_UF_CRM_CONTACT_1706242694246",
  },
] as const;
const emailPattern = /^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/;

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
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json(
      { message: "Некорректные данные формы" },
      { status: 400 },
    );
  }

  const team = body.team;
  const teamName =
    typeof body.teamName === "string" ? body.teamName.trim() : "";
  const participants = Array.isArray(body.participants)
    ? body.participants
    : [];
  if (
    (team !== "Red Team" && team !== "Blue Team") ||
    !teamName ||
    teamName.length > 250 ||
    participants.length < 4 ||
    participants.length > 5 ||
    body.personalConsent !== true ||
    body.participantConsent !== true ||
    body.marketingConsent !== true
  ) {
    return Response.json(
      { message: "Проверьте заполнение заявки и все обязательные согласия" },
      { status: 400 },
    );
  }

  const members = participants.map((item) => {
    const member =
      item && typeof item === "object" ? (item as Record<string, unknown>) : {};
    return Object.fromEntries(
      [
        "lastName",
        "firstName",
        "middleName",
        "email",
        "phone",
        "telegram",
        "city",
        "education",
      ].map((key) => [
        key,
        typeof member[key] === "string" ? member[key].trim() : "",
      ]),
    ) as Record<string, string>;
  });

  if (
    members.some(
      (member) =>
        Object.values(member).some((value) => !value || value.length > 250) ||
        member.email.length > 254 ||
        !emailPattern.test(member.email) ||
        !/^\+7\d{10}$/.test(member.phone) ||
        !/^@[a-zA-Z0-9_]{5,32}$/.test(member.telegram) ||
        `${member.lastName} ${member.firstName} ${member.middleName}`.length >
          250,
    )
  ) {
    return Response.json(
      { message: "Проверьте обязательные поля участников, почту и телефон" },
      { status: 400 },
    );
  }

  const values: Record<string, string[]> = {
    [teamField]: [team],
    [teamNameField]: [teamName],
  };
  participantFields.forEach((fields, index) => {
    const member = members[index];
    values[fields.fullName] = member
      ? [`${member.lastName} ${member.firstName} ${member.middleName}`]
      : [""];
    values[fields.email] = [member?.email ?? ""];
    values[fields.phone] = [member?.phone ?? ""];
    values[fields.telegram] = [member?.telegram ?? ""];
    values[fields.city] = [member?.city ?? ""];
    values[fields.education] = [member?.education ?? ""];
  });

  const now = Math.floor(Date.now() / 1000);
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
    values: JSON.stringify(values),
    properties: "{}",
    consents: JSON.stringify({ AGREEMENT_1: "Y" }),
    recaptcha: "undefined",
    timeZoneOffset: String(new Date().getTimezoneOffset()),
    id: "121",
    sec: "62vwtq",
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
    const responseText = await response.text();
    let result: {
      ok?: boolean;
      status?: string;
      error?: unknown;
      errors?: unknown[];
      result?: { resultId?: number | null; message?: string };
    };
    try {
      result = JSON.parse(responseText);
    } catch {
      console.error("Bitrix returned a non-JSON registration response", {
        status: response.status,
        contentType: response.headers.get("content-type"),
      });
      return Response.json(
        {
          message: `Сервис регистрации вернул неожиданный ответ (HTTP ${response.status}).`,
        },
        { status: 502 },
      );
    }

    if (
      !response.ok ||
      result.ok === false ||
      result.status === "error" ||
      result.error ||
      (Array.isArray(result.errors) && result.errors.length > 0) ||
      !result.result?.resultId
    ) {
      console.error("Bitrix did not accept a contest registration", {
        status: response.status,
        message: result.result?.message,
      });
      return Response.json(
        { message: "Битрикс не принял заявку. Попробуйте ещё раз." },
        { status: 502 },
      );
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error(
      "Could not reach Bitrix registration service",
      error instanceof Error
        ? `${error.name}: ${error.message}`
        : "Unknown error",
    );
    return Response.json(
      { message: "Не удалось связаться с сервисом регистрации" },
      { status: 502 },
    );
  }
};
