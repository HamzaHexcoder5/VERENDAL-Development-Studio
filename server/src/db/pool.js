import pg from 'pg';

// One pool for the whole API. dotenv/config is loaded by src/index.js; the seed
// and create scripts load it themselves so they can run on their own.
const { Pool } = pg;

export const pool = new Pool({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
  max: 10,
});

export const query = (text, params) => pool.query(text, params);
