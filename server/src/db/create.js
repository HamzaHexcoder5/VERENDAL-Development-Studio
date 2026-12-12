import 'dotenv/config';
import pg from 'pg';

// Creates the application database if it does not exist yet.
const database = process.env.PGDATABASE;
if (!database) throw new Error('PGDATABASE is not set');

const client = new pg.Client({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: 'postgres',
});

await client.connect();
try {
  const found = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [database]);
  if (found.rowCount) {
    console.log(`database "${database}" already exists`);
  } else {
    await client.query(`CREATE DATABASE "${database}"`);
    console.log(`database "${database}" created`);
  }
} finally {
  await client.end();
}
