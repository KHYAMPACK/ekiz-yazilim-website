# /sistem-analizi — decisions

Page for the system-integration offer (see "System Integration Business Plan", Dec 2026).

- Start screen: logo, one title, one line, "Başla" button. No header, footer or floating assistant (hidden via `HIDDEN_ON` in `components/FloatingAssistant.tsx`).
- Flow: one question per screen, tap answers + optional note, branching on "İşinizi nasıl yürütüyorsunuz?":
  - paper/WhatsApp → skips program, spend and manual-transfer questions
  - own software → extra "what's missing" question
- "Work in the background": a live map of their business and running totals (side panel on desktop, strip on mobile), plus two short "Cevaplarınızı inceliyoruz" screens. Every line on them is computed from their answers; nothing is faked.
- End: code-built summary (no AI). Shows their own numbers (monthly spend, hours/week, yearly totals), findings, and up to 5 suggested system parts. No prices from us. Contact is asked after the summary.
- Audit is advertised as free (business plan: test free with the first 5).
- Leads: Neon table `sistem_analizi_leads` (created on first submit; doubles as the pattern log) + email via Resend/Formspree. Submit succeeds if either works.
- Illustrations: original SVGs in a "soft tile + orange blob + hand-drawn black line" style, `components/sistem/Illustration.tsx`.
- Logic and copy live in `components/sistem/flow.ts`.
