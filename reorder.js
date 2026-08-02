const fs = require('fs');

let content = fs.readFileSync('src/components/Projects.jsx', 'utf8');

// Regex patterns to extract each project block
const extractProject = (title) => {
  // Regex explanation:
  // We look for a `{` followed by `title: "Title",`
  // We capture everything until the `},` at the same indentation level (or just matching braces).
  // But since the format is very strict, we can just use a non-greedy match.
  const regex = new RegExp(`\\n\\s*\\{\\s*\\n\\s*title:\\s*"${title}"[\\s\\S]*?\\},`, 'g');
  const match = content.match(regex);
  if (match) {
    content = content.replace(match[0], '');
    return match[0];
  }
  return '';
};

const zyr = extractProject('Zyratalk');
const lay = extractProject('Laytime Calculator');
const zoom = extractProject('Zoom Insurance Brokers');
const bhel = extractProject('BHEL Mobile APIs');

// Now insert them at the top of the projects array, right after `const projects = [`
const insertPos = content.indexOf('const projects = [') + 'const projects = ['.length;

const topProjects = `\n    // --- Top Highlighted Projects ---` + zyr + lay + zoom + bhel;

content = content.slice(0, insertPos) + topProjects + content.slice(insertPos);

fs.writeFileSync('src/components/Projects.jsx', content);
console.log('Reordered successfully.');
