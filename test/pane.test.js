const test = require('node:test');
const assert = require('node:assert');
const rectangleGrid = require('../index.js').rectangleGrid;
test('a wide board yields panes', () => {
  const out = rectangleGrid([0, 0, 2, 1], 40, 40, { units: 'kilometers', properties: { name: 'pane' } });
  assert.ok(out.features.length > 0);
  assert.strictEqual(out.features[0].geometry.type, 'Polygon');
  assert.strictEqual(out.features[0].properties.name, 'pane');
});
