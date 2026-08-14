import * as fs from 'fs';
import * as path from 'path';
import { scrapeLinkedInProfiles } from './linkedinScraper';

function printUsage(): void {
  console.error(
    [
      'Usage:',
      '  npm run dev -- <profileUrl> [profileUrl ...]',
      '  npm run dev -- --file urls.txt',
      '',
      'Options:',
      '  --file <path>    Read newline-separated LinkedIn profile URLs from a file',
      '  --out <path>     Write results as JSON to a file instead of stdout',
    ].join('\n')
  );
}

function parseArgs(argv: string[]): { urls: string[]; outFile?: string } {
  const urls: string[] = [];
  let outFile: string | undefined;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--file') {
      const filePath = argv[++i];
      if (!filePath) throw new Error('--file requires a path argument');
      const contents = fs.readFileSync(path.resolve(filePath), 'utf-8');
      urls.push(
        ...contents
          .split('\n')
          .map((line) => line.trim())
          .filter((line) => line.length > 0 && !line.startsWith('#'))
      );
    } else if (arg === '--out') {
      outFile = argv[++i];
      if (!outFile) throw new Error('--out requires a path argument');
    } else {
      urls.push(arg);
    }
  }

  return { urls, outFile };
}

async function main(): Promise<void> {
  const { urls, outFile } = parseArgs(process.argv.slice(2));

  if (urls.length === 0) {
    printUsage();
    process.exit(1);
  }

  const results = await scrapeLinkedInProfiles(urls);
  const output = JSON.stringify(results, null, 2);

  if (outFile) {
    fs.writeFileSync(path.resolve(outFile), output, 'utf-8');
    console.error(`Wrote ${results.length} result(s) to ${outFile}`);
  } else {
    console.log(output);
  }
}

main().catch((error) => {
  console.error('LinkedIn scrape failed:', error instanceof Error ? error.message : error);
  process.exit(1);
});
