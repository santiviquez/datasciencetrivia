/**
 * Writes the Markdown copies of the deck and of the quizzes to
 * interview-questions/ and quizzes/, the quiz section of README.md, and the
 * date each card last changed as other pages list it. Run it after editing
 * content/; the content check fails while any is stale.
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { OUT_DIR, renderQuestionFiles, repoRoot } from "./questions-markdown.mjs";
import { QUIZ_DIR, renderQuizFiles, withReadmeQuiz } from "./quizzes-markdown.mjs";
import { LISTING_DATES, renderListingDates } from "./listing-dates.mjs";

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

const readmePath = join(repoRoot, "README.md");
const readme = withReadmeQuiz(readFileSync(readmePath, "utf8"));
if (readme === null) {
  console.error("README.md has lost the quiz:start and quiz:end markers its quiz section sits between");
  process.exit(1);
}
writeFileSync(readmePath, readme);
console.log("wrote the quiz section of README.md");

const { content, redated } = renderListingDates();
writeFileSync(join(repoRoot, LISTING_DATES), content);
console.log(`wrote ${LISTING_DATES} (${redated.length} card${redated.length === 1 ? "" : "s"} re-dated)`);
