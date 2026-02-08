const fs = require('fs');
const raw = fs.readFileSync('us-map-raw.js', 'utf8');

// Extract the object content
const match = raw.match(/var usMap = \{([\s\S]*)\}/);
if (!match) { console.error('No match'); process.exit(1); }

// Use eval to parse the JS object
let usMap;
eval('usMap = {' + match[1] + '}');

const nameMap = {
  AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',
  CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'District of Columbia',
  FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',
  IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',
  ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',
  MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',
  NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',
  NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',
  PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',
  TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',
  WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming'
};

const entries = Object.entries(usMap).map(([key, path]) => {
  const id = key.toUpperCase();
  const name = nameMap[id] || id;
  // Fix comma-separated sub-paths (e.g. Michigan's two peninsulas)
  const fixedPath = path.replace(/z,M/g, 'z M');
  return { id, name, path: fixedPath };
});

let output = '// SVG path data for US states\n';
output += '// Source: Wikimedia Commons (public domain)\n';
output += '// via github.com/robflaherty/us-map-raphael\n\n';
output += 'export const statesData = ' + JSON.stringify(entries, null, 2) + ';\n\n';
output += 'export default statesData;\n';

fs.writeFileSync('politics-game/src/data/statesPaths.js', output);
console.log('Written ' + entries.length + ' states');
console.log('States:', entries.map(e => e.id).join(', '));
