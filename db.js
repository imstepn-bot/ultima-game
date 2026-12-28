import pg from 'pg'
pg.types.setTypeParser(20,Number)
const pool=new pg.Pool({connectionString:process.env.DATABASE_URL,max:6,connectionTimeoutMillis:10000,idleTimeoutMillis:25000})
pool.on('error',()=>console.error('Database connection lost'))
export async function init(){
if(!process.env.DATABASE_URL)throw Error('DATABASE_URL missing')
await pool.query(`CREATE TABLE IF NOT EXISTS accounts(id text PRIMARY KEY,username text UNIQUE NOT NULL,display text NOT NULL,salt text NOT NULL,hash text NOT NULL,avatar text NOT NULL,chatcolor int DEFAULT 0);
CREATE TABLE IF NOT EXISTS sessions(token text PRIMARY KEY,uid text NOT NULL,expires bigint NOT NULL);
CREATE TABLE IF NOT EXISTS rooms(id text PRIMARY KEY,v int,data text,ts bigint);
CREATE TABLE IF NOT EXISTS results(id text PRIMARY KEY,player text,name text,win int);
ALTER TABLE accounts ADD COLUMN IF NOT EXISTS wallet jsonb NOT NULL DEFAULT '{}';
ALTER TABLE results ADD COLUMN IF NOT EXISTS survival_points integer;
CREATE TABLE IF NOT EXISTS friendships(id bigserial PRIMARY KEY,sender text NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,recipient text NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,accepted boolean NOT NULL DEFAULT false,CHECK(sender<>recipient));
CREATE UNIQUE INDEX IF NOT EXISTS friendship_pair ON friendships((least(sender,recipient)),(greatest(sender,recipient)));
CREATE INDEX IF NOT EXISTS friends_sender ON friendships(sender);
CREATE INDEX IF NOT EXISTS friends_recipient ON friendships(recipient);
CREATE TABLE IF NOT EXISTS private_messages(id bigserial PRIMARY KEY,thread bigint NOT NULL REFERENCES friendships(id) ON DELETE CASCADE,author text NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,body text NOT NULL,room text,sent timestamptz NOT NULL DEFAULT now(),seen boolean NOT NULL DEFAULT false);
CREATE INDEX IF NOT EXISTS private_thread ON private_messages(thread,id);
CREATE INDEX IF NOT EXISTS private_unread ON private_messages(thread,author) WHERE NOT seen;
CREATE TABLE IF NOT EXISTS team_results(match_id text NOT NULL,first_id text REFERENCES accounts(id) ON DELETE CASCADE,second_id text REFERENCES accounts(id) ON DELETE CASCADE,label text NOT NULL,win int NOT NULL,played timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(match_id,first_id,second_id));
CREATE TABLE IF NOT EXISTS clubs(id bigserial PRIMARY KEY,owner text NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,partner text NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,label text NOT NULL,logo text NOT NULL,accepted boolean NOT NULL DEFAULT false,CHECK(owner<>partner));
CREATE UNIQUE INDEX IF NOT EXISTS club_pair ON clubs((least(owner,partner)),(greatest(owner,partner)));
CREATE INDEX IF NOT EXISTS score_player ON results(player);
CREATE INDEX IF NOT EXISTS roomtime ON rooms(ts);`)
}
function q(sql,...params){
let i=0
let text=sql.replaceAll('?',()=>'$'+(++i))
async function run(client=pool){let x=await client.query(text,params);return {meta:{changes:x.rowCount},results:x.rows}}
return {run,first:async()=> (await run()).results[0],all:()=>run()}
}
async function batch(ops){
const db=await pool.connect()
try{await db.query('BEGIN');let out=[];for(let op of ops)out.push(await op.run(db));await db.query('COMMIT');return out}
catch(e){await db.query('ROLLBACK');throw e}finally{db.release()}
}
export const env={DB:{prepare:sql=>({bind:(...args)=>q(sql,...args)}),batch}}
