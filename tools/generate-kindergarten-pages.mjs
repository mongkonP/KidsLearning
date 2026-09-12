import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const units = [
  ['01-pre-math-skills', 'ทักษะพื้นฐานก่อนตัวเลข', [
    ['01-classification', 'การจำแนกและจัดหมวดหมู่', [['01-colors', 'จำแนกตามสี'], ['02-sizes', 'จำแนกตามขนาด'], ['03-2d-shapes', 'รูปทรง 2 มิติ'], ['04-3d-shapes', 'รูปทรง 3 มิติ'], ['05-categories', 'จัดหมวดหมู่สิ่งของ'], ['06-odd-one-out', 'หาสิ่งที่แตกต่าง']]],
    ['02-comparison', 'การเปรียบเทียบและการวัด', [['01-size', 'ใหญ่กว่าและเล็กกว่า'], ['02-length-height', 'ยาว สั้น สูง และเตี้ย'], ['03-weight', 'หนัก เบา และเท่ากัน'], ['04-capacity', 'ความจุและปริมาตร'], ['05-quantity', 'มากกว่า น้อยกว่า และเท่ากัน']]],
    ['03-spatial-awareness', 'ตำแหน่งและทิศทาง', [['01-vertical', 'บน ล่าง สูงสุด และต่ำสุด'], ['02-horizontal', 'ซ้าย ขวา หน้า และหลัง'], ['03-depth-distance', 'ใน นอก ใกล้ ไกล และระหว่าง'], ['04-simple-mazes', 'เขาวงกตง่าย ๆ']]],
    ['04-patterns', 'แบบรูปและตรรกะ', [['01-two-colors', 'แบบรูปสีสลับ 2 สี'], ['02-three-colors', 'แบบรูปสีสลับ 3 สี'], ['03-size-patterns', 'แบบรูปขนาดสลับ'], ['04-shape-patterns', 'แบบรูปร่างสลับ'], ['05-growing-patterns', 'แบบรูปเพิ่มจำนวน']]]
  ]],
  ['02-pre-number-concepts', 'ความเข้าใจปริมาณก่อนใช้สัญลักษณ์', [
    ['05-one-many', 'หนึ่งและหลาย', [['01-identify', 'แยกหนึ่งชิ้นและหลายชิ้น'], ['02-follow-instructions', 'เลือกตามจำนวนที่กำหนด']]],
    ['06-one-to-one', 'การจับคู่หนึ่งต่อหนึ่ง', [['01-equal-pairs', 'จับคู่สิ่งของจำนวนเท่ากัน'], ['02-more-less', 'จับคู่เพื่อเปรียบเทียบมากน้อย'], ['03-sharing', 'แบ่งสิ่งของให้พอดี']]],
    ['07-number-conservation', 'ความคงสภาพของจำนวน', [['01-spread-and-close', 'จำนวนเท่ากันแม้วางต่างกัน']]]
  ]],
  ['03-number-sense', 'ตัวเลข ระบบจำนวน และการนับ', [
    ['08-number-symbols', 'รู้จักและเขียนตัวเลข', [['01-arabic-0-5', 'ตัวเลขอารบิก 0–5'], ['02-arabic-6-10', 'ตัวเลขอารบิก 6–10'], ['03-thai-0-5', 'ตัวเลขไทย ๐–๕'], ['04-thai-6-10', 'ตัวเลขไทย ๖–๑๐'], ['05-match-symbols', 'จับคู่ตัวเลขไทยและอารบิก'], ['06-zero', 'ความหมายของเลข 0']]],
    ['09-counting', 'การนับและปริมาณ', [['01-count-1-5', 'นับจำนวน 1–5'], ['02-count-6-10', 'นับจำนวน 6–10'], ['03-draw-to-number', 'วาดรูปให้ตรงจำนวน']]],
    ['10-number-order', 'ลำดับและความสัมพันธ์ของตัวเลข', [['01-ascending', 'เรียงจากน้อยไปมาก'], ['02-descending', 'เรียงจากมากไปน้อย'], ['03-missing-numbers', 'เติมตัวเลขที่หายไป'], ['04-before-after', 'ตัวเลขก่อนหน้าและถัดไป']]]
  ]],
  ['04-early-operations', 'การบวกและลบเบื้องต้น', [
    ['11-counting-on-back', 'นับเพิ่มและนับลดทีละ 1', [['01-count-on', 'นับเพิ่มจากภาพ'], ['02-count-back', 'นับลดจากภาพ']]],
    ['12-part-whole', 'การแยกและรวมจำนวน', [['01-combine-parts', 'รวมส่วนย่อยเป็นจำนวนทั้งหมด'], ['02-number-bonds', 'แยกจำนวนเป็นสองส่วน']]],
    ['13-visual-add-subtract', 'บวกและลบเชิงภาพ', [['01-symbols', 'เครื่องหมายบวกและเท่ากับ'], ['02-add-to-5', 'โจทย์บวกภาพไม่เกิน 5'], ['03-add-to-10', 'โจทย์บวกภาพไม่เกิน 10'], ['04-subtract-to-10', 'โจทย์ลบภาพไม่เกิน 10']]]
  ]]
];
const flatten = () => units.flatMap(([domainSlug, domainName, groups]) => groups.flatMap(([groupSlug, groupName, topics]) => topics.map(([topicSlug, topicName]) => ({ domainSlug, domainName, groupSlug, groupName, topicSlug, topicName }))));
const allTopics = flatten();
const levels = [
  { slug: 'kindergarten-1', name: 'อนุบาล 1', include: (t) => ['01-pre-math-skills', '02-pre-number-concepts'].includes(t.domainSlug) && !['04-3d-shapes', '04-capacity', '02-three-colors', '05-growing-patterns'].includes(t.topicSlug) },
  { slug: 'kindergarten-2', name: 'อนุบาล 2', include: (t) => !['04-early-operations'].includes(t.domainSlug) && !['02-arabic-6-10', '04-thai-6-10'].includes(t.topicSlug) },
  { slug: 'kindergarten-3', name: 'อนุบาล 3', include: () => true }
];
const page = (title, cssPath, content) => `<!doctype html><html lang="th"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${title} | โจทย์สนุก</title><link rel="stylesheet" href="${cssPath}"></head><body><header class="site-header"><a class="brand" href="${cssPath.replace('styles/main.css', 'index.html')}">✦ โจทย์สนุก</a><p>ใบงานคณิตศาสตร์อนุบาล</p></header><main>${content}</main><footer>สร้างมาเพื่อการเรียนรู้อย่างสนุก ✦</footer></body></html>`;
const save = async (path, content) => { await mkdir(join(path, '..'), { recursive: true }); await writeFile(path, content, 'utf8'); };

for (const level of levels) {
  const topics = allTopics.filter(level.include);
  const levelPath = join(root, 'levels', level.slug, 'math');
  await save(join(root, 'levels', level.slug, 'index.html'), page(`${level.name} | เลือกวิชา`, '../../styles/main.css', `<section class="section"><a class="brand" href="../index.html">← เลือกระดับชั้น</a><div class="section-heading"><p class="eyebrow">${level.name}</p><h2>เลือกวิชา</h2></div><div class="topic-grid"><a class="topic-card" href="math/index.html">คณิตศาสตร์<span>${topics.length * 5} ใบงาน</span></a><span class="topic-card">เคมี<span>เตรียมเนื้อหา</span></span><span class="topic-card">ฟิสิกส์<span>เตรียมเนื้อหา</span></span></div></section>`));
  const cards = topics.map((t) => `<a class="topic-card" href="${t.domainSlug}/${t.groupSlug}/${t.topicSlug}/index.html">${t.topicName}<span>${t.groupName}</span></a>`).join('');
  await save(join(levelPath, 'index.html'), page(`${level.name} คณิตศาสตร์`, '../../../styles/main.css', `<section class="section"><a class="brand" href="../index.html">← ${level.name}</a><div class="section-heading"><p class="eyebrow">${level.name} · คณิตศาสตร์</p><h2>เลือกทักษะที่อยากฝึก</h2><p>แต่ละทักษะมีใบงาน 5 ชุด</p></div><div class="topic-grid">${cards}</div></section>`));
  for (const topic of topics) {
    const folder = join(levelPath, topic.domainSlug, topic.groupSlug, topic.topicSlug);
    const links = Array.from({ length: 5 }, (_, i) => `<a class="topic-card" href="set-${String(i + 1).padStart(3, '0')}.html">ใบงานชุด ${String(i + 1).padStart(3, '0')}<span>5–10 กิจกรรม</span></a>`).join('');
    await save(join(folder, 'index.html'), page(`${level.name} ${topic.topicName}`, '../../../../../../styles/main.css', `<section class="section"><a class="brand" href="../../../index.html">← กลับไปเลือกทักษะ</a><div class="section-heading"><p class="eyebrow">${level.name} · ${topic.domainName}</p><h2>${topic.topicName}</h2><p>${topic.groupName}</p></div><div class="topic-grid">${links}</div></section>`));
    for (let i = 1; i <= 5; i++) {
      const set = String(i).padStart(3, '0');
      const activities = Array.from({ length: 5 }, (_, q) => `<li>กิจกรรมที่ ${q + 1}: เพิ่มโจทย์สำหรับ “${topic.topicName}” ที่นี่</li>`).join('');
      await save(join(folder, `set-${set}.html`), page(`${level.name} ${topic.topicName} ชุด ${set}`, '../../../../../../styles/main.css', `<section class="quiz-wrap"><div class="quiz-top"><a class="back-button" href="index.html">← กลับไปเลือกชุด</a><span>ใบงานชุด ${set}</span></div><article class="question-card"><p class="eyebrow">${level.name} · ${topic.groupName}</p><h2>${topic.topicName}</h2><p>ใบงานชุดนี้เตรียมพื้นที่ไว้สำหรับ 5–10 กิจกรรม</p><ol style="text-align:left;line-height:2">${activities}</ol></article></section>`));
    }
  }
}
console.log(`สร้างไฟล์อนุบาล ${levels.map((l) => `${l.name}: ${allTopics.filter(l.include).length * 6 + 1}`).join(', ')}`);
