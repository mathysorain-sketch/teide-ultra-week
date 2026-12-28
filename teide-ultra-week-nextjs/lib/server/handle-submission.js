import { PAYMENT_METHODS, RACE_PRICES_EUR } from "@/lib/event-data";

// Réception des formulaires du site, côté serveur.
//
// Avant (Netlify) : les formulaires partaient dans Netlify Forms.
// Maintenant (Next.js) : chaque formulaire envoie ses données à une route API
// de ce projet (app/api/inscripciones, app/api/voluntarios, app/api/tienda),
// qui appelle cette fonction.
//
// Pour l'instant, chaque envoi est journalisé proprement dans les logs du
// serveur (en local : le terminal ; sur Vercel : onglet Logs du projet).
// Voir le README pour brancher plus tard une vraie base de données
// (Supabase, Neon...) ou un service d'email (Resend...) à la place du log.
//
// Sécurité : le paiement est une simulation pour le projet d'école.
// Aucune donnée de carte ni numéro Bizum ne doit arriver ici, et par
// précaution cette fonction supprime tout champ sensible avant le log.

const SENSITIVE_KEY = /(card|tarjeta_numero|cvc|cvv|bizum|password|contrasena|secret)/i;

function cleanFields(raw) {
  const fields = {};
  for (const [key, value] of Object.entries(raw)) {
    if (key === "form-name" || key === "bot-field") continue; // champs techniques
    if (SENSITIVE_KEY.test(key)) continue; // jamais de donnée de paiement
    fields[key] = String(value).slice(0, 2000).trim();
  }
  return fields;
}

async function readBody(request) {
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return request.json();
  }
  const formData = await request.formData();
  return Object.fromEntries(formData.entries());
}

function validate(type, fields) {
  const errors = [];
  if (!fields.nombre) errors.push("nombre");
  if (!fields.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.push("email");
  }
  if (type === "inscripciones") {
    const amount = parseFloat(fields.importe_pagado || fields.importe_a_pagar);
    if (amount && !RACE_PRICES_EUR.includes(amount)) errors.push("importe");
    if (fields.metodo_pago && !PAYMENT_METHODS.includes(fields.metodo_pago)) {
      errors.push("metodo_pago");
    }
  }
  if (type === "tienda") {
    const total = parseFloat(fields.total_eur);
    if (!total || total <= 0) errors.push("total_eur");
    if (fields.metodo_pago && !PAYMENT_METHODS.includes(fields.metodo_pago)) {
      errors.push("metodo_pago");
    }
  }
  return errors;
}

export async function handleSubmission(request, type) {
  let raw;
  try {
    raw = await readBody(request);
  } catch {
    return Response.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  // Honeypot anti-spam : si ce champ caché est rempli, c'est un robot.
  if (raw["bot-field"]) {
    return Response.json({ ok: true });
  }

  const fields = cleanFields(raw);
  const errors = validate(type, fields);
  if (errors.length > 0) {
    return Response.json({ ok: false, error: "validation", fields: errors }, { status: 422 });
  }

  const reference = `TUW-${type.slice(0, 3).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
  const record = {
    type,
    reference,
    receivedAt: new Date().toISOString(),
    fields,
  };

  // Journal propre et structuré. Sur Vercel : projet > Logs.
  // TODO plus tard : remplacer ce log par un enregistrement en base de
  // données et/ou l'envoi d'un email de confirmation (voir README).
  console.info("[teide-ultra-week] submission", JSON.stringify(record));

  return Response.json({ ok: true, reference });
}
