// Run from the repo root with @electric-sql/pglite on NODE_PATH.
const fs = require('fs')
const assert = require('node:assert/strict')
const { PGlite } = require('@electric-sql/pglite')
const express = require('express')
;(async () => {
const db=new PGlite()
await db.exec(fs.readFileSync('server/src/db/schema.sql','utf8'))
await db.exec(fs.readFileSync('server/src/db/inquiry.sql','utf8'))
const {pool}=require('./src/db/pool.js')
pool.query=(...a)=>db.query(...a)
const app=express()
app.use(express.json())
app.use('/api',require('./src/routes/submissions.js').default)
const server=app.listen(0,'127.0.0.1')
await require('events').once(server,'listening')
const base='http://127.0.0.1:'+server.address().port
Object.assign(process.env,{CONTACT_BACKEND:'postgres-resend',RESEND_API_KEY:'fake',INQUIRY_FROM:'from@example.invalid',INQUIRY_TO:'to@example.invalid'})
let calls=[],accept=false
const localFetch=global.fetch
global.fetch=async(url,opt)=>{calls.push(opt);return Response.json(accept?{id:'mock'}:{},{status:accept?200:503})}

const submit = body => localFetch(base + '/api/contact', {
  method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body)
})
const data = {
  requestId: crypto.randomUUID(), name: 'Test', email: 'test@example.invalid',
  topic: 'Software', consent: 'yes', message: 'Synthetic project for QA only'
}
assert.equal((await submit({...data, phone:'bad'})).status,400)
assert.equal((await submit({...data, consent:''})).status,400)
assert.equal((await submit(data)).status,503)
accept = true
assert.equal((await (await submit(data)).json()).notified,true)
assert.equal((await submit(data)).status,200)
assert.equal((await submit({...data,name:'Changed'})).status,409)
assert.equal(calls.length,2)
assert.equal(calls[0].headers['Idempotency-Key'],calls[1].headers['Idempotency-Key'])
assert.equal((await submit({...data,requestId:crypto.randomUUID(),phone:'+1 202 555 0111'})).status,200)
assert(calls[2].body.includes('+1 202 555 0111'))
assert.deepEqual((await db.query('SELECT phone FROM contacts ORDER BY id')).rows,
  [{phone:null},{phone:'+1 202 555 0111'}])
console.log('PASS validation, delivery failure, retry, replay, conflict, optional phone, notification and database')
server.close()
await db.close()
})().catch(error => { console.error(error); process.exit(1) })

