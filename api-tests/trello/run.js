// Runs the Trello collection with Newman.
// Credentials come from environment variables, so they never need to be saved in a file.
const path = require('path');
const newman = require('newman');

const { TRELLO_KEY, TRELLO_TOKEN } = process.env;

if (!TRELLO_KEY || !TRELLO_TOKEN) {
  console.error('Set TRELLO_KEY and TRELLO_TOKEN first. See api-tests/trello/README.md.');
  process.exit(1);
}

newman.run(
  {
    collection: path.join(__dirname, 'trello.postman_collection.json'),
    envVar: [
      { key: 'baseUrl', value: process.env.TRELLO_BASE_URL || 'https://api.trello.com' },
      { key: 'trelloKey', value: TRELLO_KEY },
      { key: 'trelloToken', value: TRELLO_TOKEN },
    ],
    delayRequest: 500,
    reporters: ['cli', 'junit'],
    reporter: { junit: { export: path.join(__dirname, '../../reports/trello.xml') } },
  },
  (error, summary) => {
    // Newman reports failed checks in the summary, not as an error, so look at both.
    const failures = summary?.run?.failures?.length ?? 0;
    if (error || failures > 0) {
      console.error(error ? `The run stopped: ${error.message}` : `${failures} check(s) failed.`);
      process.exit(1);
    }
    console.log('All checks passed.');
  },
);
