const fs = require('fs');
const path = require('path');
const yaml = require('yaml');

function loadConfig(dir = path.join(__dirname, '..')) {
  return yaml.parse(fs.readFileSync(path.join(dir, 'config.yaml'), 'utf8'));
}

module.exports = { loadConfig };
