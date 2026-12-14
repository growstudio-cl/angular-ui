#!/usr/bin/env node
import { run, UserError } from '../src/cli.mjs';

try {
  run(process.argv.slice(2));
} catch (error) {
  if (error instanceof UserError || error?.code?.startsWith?.('ERR_PARSE_ARGS')) {
    console.error(error.message);
    process.exit(1);
  }
  throw error;
}
