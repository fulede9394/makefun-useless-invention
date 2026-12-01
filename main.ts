// The Useless Invention Pitch Tank
// Pitch: the SnoozeClock — an alarm clock that snoozes itself.
import * as fsp from "node:fs/promises";
import * as path from "node:path";

const pitchConfig = {
  // One deadpan pitch: named object, ordinary job, worse than nothing.
  pitch:
    "Investors, meet the SnoozeClock: an alarm clock that snoozes itself every nine minutes, so you'll never wake up late, you'll never wake up at all.",
  minChars: 1,
  maxChars: 200,
  fileName: "entry.txt",
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return path.join(process.cwd(), "output");
}

function validate(text: string): void {
  // Gate mirror: entry.txt must be 1–200 chars, non-whitespace.
  const trimmed = text.trim();
  if (trimmed.length < pitchConfig.minChars) {
    throw new Error("pitch is empty");
  }
  if (text.length > pitchConfig.maxChars) {
    throw new Error(`pitch is ${text.length} chars, over the ${pitchConfig.maxChars} gate`);
  }
  if (!text.includes("\n") && trimmed.split(/\s+/).length < 5) {
    throw new Error("pitch is too short to be a pitch");
  }
}

async function runPitch(): Promise<void> {
  validate(pitchConfig.pitch);
  const outDir = resolveOutputDir();
  await fsp.mkdir(outDir, { recursive: true });
  const target = path.join(outDir, pitchConfig.fileName);
  await fsp.writeFile(target, pitchConfig.pitch, "utf8");
  const back = await fsp.readFile(target, "utf8");
  if (back !== pitchConfig.pitch) throw new Error("round-trip mismatch");
  console.log(`wrote ${back.length} chars to ${target}`);
}

await runPitch();
