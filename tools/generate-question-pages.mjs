import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const levels = [
  ['kindergarten-1', 'อนุบาล 1'], ['kindergarten-2', 'อนุบาล 2'], ['kindergarten-3', 'อนุบาล 3'],
  ['primary-1', 'ประถม 1'], ['primary-2', 'ประถม 2'], ['primary-3', 'ประถม 3'], ['primary-4', 'ประถม 4'], ['primary-5', 'ประถม 5'], ['primary-6', 'ประถม 6'],
  ['middle-1', 'ม.1'], ['middle-2', 'ม.2'], ['middle-3', 'ม.3'], ['highschool-4', 'ม.4'], ['highschool-5', 'ม.5'], ['highschool-6', 'ม.6']
];
const subjects = {
  math: { label: 'คณิตศาสตร์', topics: ['number', 'addition-subtraction', 'multiplication-division', 'geometry', 'problem-solving'] },
  chemistry: { label: 'เคมี', topics: ['matter', 'materials', 'chemical-change'] },
  physics: { label: 'ฟิสิกส์', topics: ['force-motion', 'energy', 'light-sound'] }
};
const titleOf = (slug) => ({ number: 'จำนวนและตัวเลข', 'addition-subtraction': 'การบวกและลบ', 'multiplication-division': 'การคูณและหาร', geometry: 'เรขาคณิต', 'problem-solving': 'โจทย์ปัญหา', matter: 'สสาร', materials: 'วัสดุ', 'chemical-change': 'การเปลี่ยนแปลงทางเคมี', 'force-motion': 'แรงและการเคลื่อนที่', energy: 'พลังงาน', 'light-sound': 'แสงและเสียง' }[slug]);
const page = (title, body) => `<!doctype html><html lang="th"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${title} | โจทย์สนุก</title><link rel="stylesheet" href="../../../../styles/main.css"></head><body><main class="section">${body}</main></body></html>`;

async function save(path, content) { await mkdir(join(path, '..'), { recursive: true }); await writeFile(path, content, 'utf8'); }

for (const [levelSlug, levelName] of levels) {
  const levelPath = join(root, 'levels', levelSlug);
  const subjectCards = Object.entries(subjects).map(([slug, subject]) => `<a class="topic-card" href="${slug}/index.html">${subject.label}<span>${subject.topics.length * 5} ชุดโจทย์</span></a>`).join('');
  await save(join(levelPath, 'index.html'), page(`${levelName} | เลือกวิชา`, `<a class="brand" href="../index.html">← เลือกระดับชั้น</a><div class="section-heading"><p class="eyebrow">${levelName}</p><h2>เลือกวิชา</h2></div><div class="topic-grid">${subjectCards}</div>`));
  for (const [subjectSlug, subject] of Object.entries(subjects)) {
    const subjectPath = join(levelPath, subjectSlug);
    const topicCards = subject.topics.map((topic) => `<a class="topic-card" href="${topic}/set-001.html">${titleOf(topic)}<span>5 ชุดโจทย์</span></a>`).join('');
    await save(join(subjectPath, 'index.html'), page(`${levelName} ${subject.label}`, `<a class="brand" href="../index.html">← ${levelName}</a><div class="section-heading"><p class="eyebrow">${levelName} · ${subject.label}</p><h2>เลือกหัวข้อ</h2></div><div class="topic-grid">${topicCards}</div>`));
    for (const topic of subject.topics) {
      for (let number = 1; number <= 5; number++) {
        const set = String(number).padStart(3, '0');
        const path = join(subjectPath, topic, `set-${set}.html`);
        const content = page(`${levelName} ${subject.label} ${titleOf(topic)} ชุด ${set}`, `<a class="brand" href="../index.html">← ${subject.label}</a><div class="section-heading"><p class="eyebrow">${levelName} · ${subject.label}</p><h2>${titleOf(topic)} — ชุด ${set}</h2><p>หน้านี้เป็นโครงสำหรับโจทย์ 5–10 ข้อ</p></div><article class="question-card"><p class="eyebrow">ชุดโจทย์ ${set}</p><h2>เพิ่มโจทย์ของคุณที่นี่</h2><p>สามารถวางโจทย์ คำตอบ และคำอธิบายเฉลยเฉพาะชุดได้ในไฟล์นี้</p></article>`);
        await save(path, content);
      }
    }
  }
}
console.log(`สร้างหน้า HTML เรียบร้อย: ${levels.length * 45 + levels.length * 4 + 1} ไฟล์`);
