const assert = require('assert');
const { greet } = require('../index');

const expected = "hello from CodeBuild";
const actual = greet();

if (actual !== expected) {
  console.error(`Test failed: expected "${expected}", got "${actual}"`);
  process.exit(1); // non-zero exit → build fails
} else {
  console.log("Test passed");
  process.exit(0);
}

