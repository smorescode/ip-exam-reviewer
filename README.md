# ITPEC IP Reviewer

A local-first reviewer website for students preparing for the ITPEC IT Passport (IP) Examination.

The app is built with Next.js and focuses on repeated practice, randomized exam sets, topic review, mock exams, and progress tracking. It currently uses a generated question bank based on topic definitions inside the project and includes a JSON answer-key export for validation.

## Features

- Practice mode with one question at a time
- Hidden answers until submit, show-answer, or review mode
- Randomized 30-question exam mode
- 100-question mock exam simulation
- Topic review with explanations and traps
- Study roadmap and analytics views
- Local progress persistence with `localStorage`
- Exportable JSON answer key for the generated question bank

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4

## Project Structure

```text
app/
  components/reviewer/
    QuestionCard.tsx
    ui.tsx
    sections/
      AnalyticsSection.tsx
      DashboardSection.tsx
      ExamSection.tsx
      HomeSection.tsx
      MockSection.tsx
      PracticeSection.tsx
      RoadmapSection.tsx
      TopicsSection.tsx
  data/
    reviewer-data.ts
  lib/reviewer/
    session.ts
    storage.ts
    types.ts
  layout.tsx
  page.tsx
  reviewer-app.tsx

generated/
  answer-key.json

scripts/
  export-answer-key.mjs

ip-exam-questionnaire/
  2024A_IP/
  2024S_IP/
  2025A_IP/
  2025S_IP/
```

## Where The Questions Live

The source for the generated reviewer questions is:

- `app/data/reviewer-data.ts`

Important exports in that file:

- `topicDefinitions`: seed concepts per topic
- `questionBank`: the generated question bank used by the app
- `topicFrequencyTable`: topic ranking metadata shown in the UI

The app currently uses the generated `questionBank` directly. The bundled PDFs in `ip-exam-questionnaire/` are not currently parsed into live questions.

## Where The Answers Live

Each question in `questionBank` contains:

- `options`
- `answerIndex`
- `explanation`

For easier review outside the app, a JSON answer key is generated at:

- `generated/answer-key.json`

## Getting Started

Install dependencies if needed:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Validation Commands

Lint:

```bash
npm run lint
```

Type check:

```bash
npx tsc --noEmit
```

## Export The Answer Key

Regenerate the JSON answer key from the live question bank:

```bash
node --experimental-strip-types scripts/export-answer-key.mjs
```

This writes:

- `generated/answer-key.json`

## Current Limitations

- The question bank is generated from local topic definitions and is not yet officially validated against extracted ITPEC answer keys.
- The bundled exam PDFs are included in the repo but are not currently parsed into the reviewer flow.
- In this environment, `npm run build` compiles successfully and then fails with a local `spawn EPERM` process restriction during Next.js build finalization. Lint and TypeScript checks pass.

## Notes

- The upload feature was intentionally removed from the app UI.
- Progress data is stored locally in the browser.
- Answer order is randomized at session time, so the exported answer key reflects the base question-bank order, not the per-session shuffled UI order.
