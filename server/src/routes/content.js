import { Router } from 'express';
import { query } from '../db/pool.js';

// Content API. Every response mirrors client/src/content.js field for field, so
// React can swap its bundled copy for the database copy without any re-shaping.
const router = Router();

const handle = (fn) => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);

const image = (row) => ({ src: row.img_src, width: row.img_width, height: row.img_height, alt: row.img_alt });
const strip = ({ position, ...row }) => row;
const byPosition = 'ORDER BY position';

const readers = {
  async work() {
    const { rows } = await query(`SELECT position, tag, name, line, img_src, img_width, img_height, img_alt FROM work ${byPosition}`);
    return rows.map((row) => ({ tag: row.tag, name: row.name, line: row.line, img: image(row) }));
  },
  async industries() {
    const { rows } = await query(`SELECT position, year, name, line, img_src, img_width, img_height, img_alt FROM industries ${byPosition}`);
    return rows.map((row) => ({ year: row.year, name: row.name, line: row.line, img: image(row) }));
  },
  async techLayers() {
    const { rows } = await query(`SELECT position, year, name, line, img_src, img_width, img_height, img_alt FROM tech_layers ${byPosition}`);
    return rows.map((row) => ({ year: row.year, name: row.name, line: row.line, img: image(row) }));
  },
  async services() {
    const { rows: services } = await query(`SELECT id, position, slug, title, line, img_src, img_width, img_height, img_alt FROM services ${byPosition}`);
    const { rows: tags } = await query(`SELECT service_id, position, label FROM service_tags ORDER BY service_id, position`);
    return services.map((row) => ({
      slug: row.slug,
      title: row.title,
      line: row.line,
      tags: tags.filter((tag) => tag.service_id === row.id).map((tag) => tag.label),
      img: image(row),
    }));
  },
  async steps() {
    const { rows } = await query(`SELECT position, title, body FROM steps ${byPosition}`);
    return rows.map((row) => ({ title: row.title, text: row.body }));
  },
  async expectations() {
    const { rows } = await query(`SELECT position, title, place FROM expectations ${byPosition}`);
    return rows.map(strip);
  },
  async studioShots() {
    const { rows } = await query(`SELECT position, class_name, img_src, img_width, img_height, img_alt FROM studio_shots ${byPosition}`);
    return rows.map((row) => ({ className: row.class_name, img: image(row) }));
  },
  async journalShots() {
    const { rows } = await query(`SELECT position, img_src, img_width, img_height, img_alt FROM journal_shots ${byPosition}`);
    return rows.map(image);
  },
  async journal() {
    const { rows } = await query(`
      SELECT position, kind,
             to_char(published_at, 'YYYY-MM-DD') AS datetime,
             published_label AS date,
             read_time AS read,
             title, body AS text
      FROM journal ${byPosition}`);
    return rows.map(strip);
  },
  async faqs() {
    const { rows } = await query(`SELECT position, question, answer FROM faqs ${byPosition}`);
    return rows.map(strip);
  },
};

const send = (key) => handle(async (req, res) => res.json(await readers[key]()));

router.get('/work', send('work'));
router.get('/industries', send('industries'));
router.get('/tech-layers', send('techLayers'));
router.get('/services', send('services'));
router.get('/steps', send('steps'));
router.get('/expectations', send('expectations'));
router.get('/studio-shots', send('studioShots'));
router.get('/journal-shots', send('journalShots'));
router.get('/journal', send('journal'));
router.get('/faqs', send('faqs'));

// Everything at once - what the page fetches on load.
router.get('/content', handle(async (req, res) => {
  const [work, industries, techLayers, services, steps, expectations, studioShots, journalShots, journal, faqs] = await Promise.all([
    readers.work(), readers.industries(), readers.techLayers(), readers.services(), readers.steps(),
    readers.expectations(), readers.studioShots(), readers.journalShots(), readers.journal(), readers.faqs(),
  ]);
  res.json({ work, industries, techLayers, services, steps, expectations, studioShots, journalShots, journal, faqs });
}));

export default router;
