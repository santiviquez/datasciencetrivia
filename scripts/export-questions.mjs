/**
 * Writes the Markdown copies of the deck and of the quizzes to
 * interview-questions/ and quizzes/. Run it after editing content/; the
 * content check fails while either is stale.
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { OUT_DIR, renderQuestionFiles, repoRoot } from "./questions-markdown.mjs";
import { QUIZ_DIR, renderQuizFiles } from "./quizzes-markdown.mjs";

for (const [out, files] of [
  [OUT_DIR, renderQuestionFiles()],
  [QUIZ_DIR, renderQuizFiles()],
]) {
  const dir = join(repoRoot, out);
  mkdirSync(dir, { recursive: true });

  // Drop files a renamed or removed category or quiz left behind.
  for (const name of readdirSync(dir)) {
    if (!files.has(`${out}/${name}`)) rmSync(join(dir, name));
  }
  for (const [path, content] of files) writeFileSync(join(repoRoot, path), content);

  console.log(`wrote ${files.size} files to ${out}/`);
}
