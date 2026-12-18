// The spike's findings as SARIF 2.1.0: one rule, results at the same places the check run annotates.
const locations = [
  ['spike/changed.txt', 2],
  ['spike/changed.txt', 40],
  ['README.md', 1],
  ['services.json', 3],
]
const results = locations.map(([uri, startLine], index) => ({
  ruleId: 'ui-never-uses-db',
  level: 'error',
  message: {text: `SARIF finding ${index + 1}: ui reaches db directly.`},
  locations: [{physicalLocation: {artifactLocation: {uri}, region: {startLine}}}],
}))
const sarif = {
  version: '2.1.0',
  $schema: 'https://json.schemastore.org/sarif-2.1.0.json',
  runs: [
    {
      tool: {
        driver: {
          name: 'Projections',
          informationUri: 'https://github.com/githubnext/projections',
          rules: [{id: 'ui-never-uses-db', shortDescription: {text: 'The UI never uses the database directly'}}],
        },
      },
      results,
    },
  ],
}
console.log(JSON.stringify(sarif, null, 2))
