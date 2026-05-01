// Structural source of truth for MP and ADUN email template ids/emoji order.
// Translatable strings (topic, hint, subject, prose, slot labels) live in
// src/i18n/en.js and src/i18n/ms.js under the `emailTemplates` namespace.
//
// buildTemplate(kind, id, t, name, seatName) returns a fully realised template
// object in the same shape callers expect (subject/body functions producing
// segment arrays of { t: 'text', v } | { t: 'slot', label }), with prose
// interpolated and slots interleaved.
//
// Segments alternate starting with text, so the bundle must satisfy:
//   body.length === slots.length      (sequence ends with a slot)
//   body.length === slots.length + 1  (sequence ends with text)
// Anything else means the BM bundle has drifted from the EN bundle.

export const TEMPLATE_IDS = {
  mp: [
    { id: 'cost',   emoji: '🧾' },
    { id: 'edu',    emoji: '🏫' },
    { id: 'net',    emoji: '📶' },
    { id: 'health', emoji: '⚕️' },
    { id: 'law',    emoji: '⚖️' },
  ],
  adun: [
    { id: 'drain', emoji: '🚰' },
    { id: 'road',  emoji: '🛣️' },
    { id: 'park',  emoji: '🌳' },
    { id: 'light', emoji: '💡' },
    { id: 'dev',   emoji: '🏗️' },
  ],
}

function interpolate(text, name, seatName) {
  return String(text)
    .replace(/\{name\}/g, name)
    .replace(/\{seatName\}/g, seatName)
}

export function buildTemplate(kind, id, t, name, seatName) {
  const def = TEMPLATE_IDS[kind].find((x) => x.id === id)
  if (!def) throw new Error(`Unknown template ${kind}.${id}`)
  const tmpl = t(`emailTemplates.${kind}.${id}`)
  if (!tmpl || !Array.isArray(tmpl.body) || !Array.isArray(tmpl.slots)) {
    throw new Error(`Missing or malformed template bundle for ${kind}.${id}`)
  }
  const b = tmpl.body.length
  const s = tmpl.slots.length
  if (b !== s && b !== s + 1) {
    throw new Error(
      `Template ${kind}.${id} broken: body.length (${b}) must equal slots.length (${s}) or slots.length + 1 (${s + 1})`,
    )
  }
  return {
    id,
    emoji: def.emoji,
    topic: tmpl.topic,
    hint: tmpl.hint,
    subject: () => interpolate(tmpl.subject, name, seatName),
    body: () => buildSegments(tmpl, name, seatName),
  }
}

function buildSegments(tmpl, name, seatName) {
  const segments = []
  for (let i = 0; i < tmpl.body.length; i++) {
    segments.push({ t: 'text', v: interpolate(tmpl.body[i], name, seatName) })
    if (i < tmpl.slots.length) {
      segments.push({ t: 'slot', label: tmpl.slots[i] })
    }
  }
  return segments
}

export function buildTemplates(kind, t, name, seatName) {
  return TEMPLATE_IDS[kind].map((def) => buildTemplate(kind, def.id, t, name, seatName))
}

// Convert a segments array to a plain string with `[label]` placeholders for
// slots. Used for the "copy template" button and when rendering on HomePage
// (which presents slots statically rather than as inputs).
export function segmentsToPlainText(segments) {
  return segments
    .map((seg) => (seg.t === 'text' ? seg.v : `[${seg.label}]`))
    .join('')
}
