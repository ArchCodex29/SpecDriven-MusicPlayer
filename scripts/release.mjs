import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const choices = ["major", "minor", "patch"];

async function selectBump() {
  const [argument, ...extraArguments] = process.argv.slice(2);

  if (extraArguments.length > 0) {
    throw new Error("Choose only one version bump: major, minor, or patch.");
  }

  if (argument) {
    if (!choices.includes(argument)) {
      throw new Error("Version bump must be major, minor, or patch.");
    }

    return argument;
  }

  if (!stdin.isTTY) {
    throw new Error("Choose a version bump: major, minor, or patch.");
  }

  const readline = createInterface({ input: stdin, output: stdout });
  try {
    stdout.write("Choose version bump: 1) major  2) minor  3) patch\n");
    const answer = await readline.question("> ");
    const bump = choices[Number(answer) - 1] ?? answer;

    if (!choices.includes(bump)) {
      throw new Error("Version bump must be major, minor, or patch.");
    }

    return bump;
  } finally {
    readline.close();
  }
}

function run(command, args) {
  execFileSync(command, args, { cwd: root, stdio: "inherit" });
}

try {
  const bump = await selectBump();
  const status = execFileSync("git", ["status", "--porcelain"], {
    cwd: root,
    encoding: "utf8",
  });

  if (status.trim()) {
    throw new Error("Commit or stash your changes before creating a release.");
  }

  execFileSync("git", ["remote", "get-url", "origin"], {
    cwd: root,
    stdio: "ignore",
  });

  run("npm", ["version", bump]);

  const { version } = JSON.parse(readFileSync(`${root}/package.json`, "utf8"));
  const tag = `v${version}`;
  run("git", ["push", "origin", tag]);
  stdout.write(`Pushed ${tag} to origin.\n`);
} catch (error) {
  if (error instanceof Error) {
    console.error(error.message);
  }

  process.exitCode = 1;
}
