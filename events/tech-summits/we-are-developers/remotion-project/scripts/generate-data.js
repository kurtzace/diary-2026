const fs = require('fs');
const path = require('path');

const mdDir = path.resolve(__dirname, '../../');
const outDir = path.join(__dirname, '../src/data');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, {recursive: true});

const skipFiles = new Set(['README.md', 'agenda_fetched.md']);
const talks = [];

fs.readdirSync(mdDir)
  .filter(f => f.endsWith('.md') && !skipFiles.has(f))
  .sort()
  .forEach(file => {
    const full = path.join(mdDir, file);
    const raw = fs.readFileSync(full, 'utf8');

    const titleMatch = raw.match(/^#\s+(.*)$/m);
    const title = titleMatch ? titleMatch[1].trim() : file.replace('.md', '');

    const imgMatch = raw.match(/!\[.*?\]\((diagrams_rendered\/[^)]+)\)/);
    const image = imgMatch ? imgMatch[1] : null;

    // Extract headings (## / ###) and short key points for SmartArt / Table
    const headings = raw
      .split(/\r?\n/)
      .filter(l => /^#{2,3}\s+/.test(l))
      .map(l => l.replace(/^#{2,3}\s+/, '').replace(/\*\*/g, '').trim())
      .filter(h => !/^(Handwritten|Research|Summary)/i.test(h))
      .slice(0, 4);

    const lines = raw
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(l => l && !l.startsWith('#') && !l.startsWith('![') && !l.startsWith('```') && !l.startsWith('---') && !l.startsWith('>'));

    const cleanText = lines
      .map(l => l.replace(/^[-*]\s+/, '').replace(/\*\*/g, '').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'))
      .filter(l => l.length > 20 && !l.startsWith('http'));

    // Keep SmartArt items short and punchy
    const smartCards = (headings.length >= 2 ? headings : cleanText.slice(0, 4)).map((item, idx) => {
      const detail = cleanText[idx] || '';
      const shortDetail = detail.length > 90 ? detail.slice(0, 87) + '...' : detail;
      return {
        label: item.length > 45 ? item.slice(0, 42) + '...' : item,
        detail: shortDetail,
      };
    });

    const narration = cleanText.slice(0, 8).join(' ');
    const charCount = title.length + narration.length;
    const duration = Math.max(8, Math.round(charCount * 0.06) + 2);

    talks.push({file, title, smartCards, image, charCount, duration});
  });

let offset = 0;
talks.forEach(t => {
  t.offset = offset;
  offset += Math.round(t.duration * 30);
});

fs.writeFileSync(path.join(outDir, 'talks.json'), JSON.stringify(talks, null, 2));
console.log(`Updated talks.json (${talks.length} sessions, total ${talks.reduce((a, b) => a + b.duration, 0)}s)`);
