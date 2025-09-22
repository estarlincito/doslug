#!/usr/bin/env node

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-console */

import { doSlug } from './core/slug.js';
import { version } from './utils/pkg.js';

const args = process.argv.slice(2);

const printHelp = () => {
  console.log(`
Usage: doslug [string] [options]

Commands:
  <string>                 Convert the provided string to a URL-friendly slug
  --help                   Show this help message
  --version                Show version

Examples:
  doslug "Héllo Wörld!!!"
  doslug --version
  doslug --help
`);
};

const run = async () => {
  try {
    if (args.length === 0) {
      throw new TypeError('No input string provided');
    }

    switch (args[0]) {
      case '--help': {
        printHelp();
        break;
      }
      case '--version': {
        console.log(`doslug v${version}`);
        break;
      }
      default: {
        // Treat the first argument as the input string to doslug
        const input = args[0];
        const slug = doSlug(input);
        console.log(slug);
        break;
      }
    }
  } catch (error: any) {
    console.error('Error:', error.message);
    printHelp();
    process.exit(1);
  }
};

await run();
