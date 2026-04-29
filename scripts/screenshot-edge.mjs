import { mkdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

import { chromium } from "playwright";

const DEFAULT_URL = "http://127.0.0.1:3001";
const DEFAULT_OUTPUT = "screenshots/local-home.png";
const DEFAULT_WAIT_MS = 1500;
const DEFAULT_WIDTH = 1440;
const DEFAULT_HEIGHT = 1600;

function toPositiveNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

async function main() {
  const url = process.argv[2] ?? process.env.SCREENSHOT_URL ?? DEFAULT_URL;
  const outputArg =
    process.argv[3] ?? process.env.SCREENSHOT_PATH ?? DEFAULT_OUTPUT;
  const outputPath = path.resolve(process.cwd(), outputArg);
  const waitMs = toPositiveNumber(
    process.env.SCREENSHOT_WAIT_MS,
    DEFAULT_WAIT_MS,
  );
  const width = toPositiveNumber(process.env.SCREENSHOT_WIDTH, DEFAULT_WIDTH);
  const height = toPositiveNumber(process.env.SCREENSHOT_HEIGHT, DEFAULT_HEIGHT);
  const channel = process.env.PLAYWRIGHT_CHANNEL ?? "msedge";

  await mkdir(path.dirname(outputPath), { recursive: true });

  const browser = await chromium.launch({
    channel,
    headless: true,
  });

  try {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
    });

    await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 30_000,
    });

    if (waitMs > 0) {
      await page.waitForTimeout(waitMs);
    }

    await page.screenshot({
      path: outputPath,
      fullPage: true,
    });

    console.log(`Saved screenshot to ${outputPath}`);
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error("Screenshot failed.");
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
