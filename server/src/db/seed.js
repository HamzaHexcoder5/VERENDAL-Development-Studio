import 'dotenv/config';
import fs from 'node:fs';
import CONTENT from '../../../client/src/content.js';
import { pool } from './pool.js';

// Creates the schema and fills it with the template's own copy. The data comes
// from client/src/content.js, so the database, the API and React share one text.

const schema = fs.readFileSync(new URL('./schema.sql', import.meta.url), 'utf8');
await pool.query(schema);

await pool.query(`
  TRUNCATE service_tags, services, work, industries, tech_layers, steps, expectations,
            studio_shots, journal_shots, journal, faqs
  RESTART IDENTITY CASCADE
`);

const image = (img) => [img.src, img.width, img.height, img.alt];

for (const [index, item] of CONTENT.work.entries()) {
  await pool.query(
    'INSERT INTO work (position, tag, name, line, img_src, img_width, img_height, img_alt) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
    [index + 1, item.tag, item.name, item.line, ...image(item.img)],
  );
}

for (const [index, item] of CONTENT.industries.entries()) {
  await pool.query(
    'INSERT INTO industries (position, year, name, line, img_src, img_width, img_height, img_alt) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
    [index + 1, item.year, item.name, item.line, ...image(item.img)],
  );
}

for (const [index, item] of CONTENT.techLayers.entries()) {
  await pool.query(
    'INSERT INTO tech_layers (position, year, name, line, img_src, img_width, img_height, img_alt) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
    [index + 1, item.year, item.name, item.line, ...image(item.img)],
  );
}

for (const [index, item] of CONTENT.services.entries()) {
  const { rows } = await pool.query(
    'INSERT INTO services (position, slug, title, line, img_src, img_width, img_height, img_alt) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id',
    [index + 1, item.slug, item.title, item.line, ...image(item.img)],
  );
  for (const [tagIndex, label] of item.tags.entries()) {
    await pool.query(
      'INSERT INTO service_tags (service_id, position, label) VALUES ($1,$2,$3)',
      [rows[0].id, tagIndex + 1, label],
    );
  }
}

for (const [index, item] of CONTENT.steps.entries()) {
  await pool.query('INSERT INTO steps (position, title, body) VALUES ($1,$2,$3)', [index + 1, item.title, item.text]);
}

for (const [index, item] of CONTENT.expectations.entries()) {
  await pool.query('INSERT INTO expectations (position, title, place) VALUES ($1,$2,$3)', [index + 1, item.title, item.place]);
}

for (const [index, item] of CONTENT.studioShots.entries()) {
  await pool.query(
    'INSERT INTO studio_shots (position, class_name, img_src, img_width, img_height, img_alt) VALUES ($1,$2,$3,$4,$5,$6)',
    [index + 1, item.className, ...image(item.img)],
  );
}

for (const [index, item] of CONTENT.journalShots.entries()) {
  await pool.query(
    'INSERT INTO journal_shots (position, img_src, img_width, img_height, img_alt) VALUES ($1,$2,$3,$4,$5)',
    [index + 1, item.src, item.width, item.height, item.alt],
  );
}

for (const [index, item] of CONTENT.journal.entries()) {
  await pool.query(
    `INSERT INTO journal (position, kind, published_at, published_label, read_time, title, body)
     VALUES ($1,$2,$3,$4,$5,$6,$7)`,
    [index + 1, item.kind, item.datetime, item.date, item.read, item.title, item.text],
  );
}

for (const [index, item] of CONTENT.faqs.entries()) {
  await pool.query('INSERT INTO faqs (position, question, answer) VALUES ($1,$2,$3)', [index + 1, item.question, item.answer]);
}

const counts = {};
for (const table of ['work', 'industries', 'tech_layers', 'services', 'service_tags', 'steps', 'expectations', 'studio_shots', 'journal_shots', 'journal', 'faqs']) {
  const { rows } = await pool.query(`SELECT count(*)::int AS n FROM ${table}`);
  counts[table] = rows[0].n;
}
console.log('seeded:', JSON.stringify(counts));

await pool.end();
