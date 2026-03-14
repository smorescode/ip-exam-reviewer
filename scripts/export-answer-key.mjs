import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const dataModule = await import(
  pathToFileURL(path.join(projectRoot, "app/data/reviewer-data.ts")).href
);

const answerKey = dataModule.questionBank.map((question) => ({
  id: question.id,
  topicId: question.topicId,
  topicName: question.topicName,
  difficulty: question.difficulty,
  sourceType: question.sourceType,
  sourceSession: question.sourceSession,
  question: question.question,
  options: question.options,
  answerIndex: question.answerIndex,
  answerLetter: ["a", "b", "c", "d"][question.answerIndex],
  correctAnswer: question.options[question.answerIndex],
  explanation: question.explanation,
}));

const outputDir = path.join(projectRoot, "generated");
const outputPath = path.join(outputDir, "answer-key.json");

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, `${JSON.stringify(answerKey, null, 2)}\n`, "utf8");

console.log(`Wrote ${answerKey.length} answers to ${outputPath}`);
