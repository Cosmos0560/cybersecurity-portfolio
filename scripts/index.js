// Entry point for `node --test scripts/`: on current Node versions a directory argument
// resolves to its index.js, so this file loads the test suite. Same as: node --test scripts/build.test.mjs
import('./build.test.mjs');
