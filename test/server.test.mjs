import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {once} from 'node:events';
import {createApp} from '../scripts/server.mjs';
test('serves assets and blocks hidden files, missing files and writes',async()=>{
 const root=await mkdtemp(join(tmpdir(),'abek-lab-'));
 await writeFile(join(root,'index.html'),'ABEK Systems');await writeFile(join(root,'app.mjs'),'export {};');await writeFile(join(root,'.secret'),'private');
 const server=createApp(root);server.listen(0,'127.0.0.1');await once(server,'listening');
 try{
 const base=`http://127.0.0.1:${server.address().port}`;
 assert.equal(await(await fetch(base)).text(),'ABEK Systems');
 assert.match((await fetch(`${base}/app.mjs`)).headers.get('content-type'),/javascript/);
 assert.equal((await fetch(`${base}/missing`)).status,404);
 assert.equal((await fetch(`${base}/.secret`)).status,404);
 assert.equal((await fetch(base,{method:'POST'})).status,405);
 assert.equal((await fetch(base,{method:'HEAD'})).status,200);
 }finally{await new Promise(resolve=>server.close(resolve));await rm(root,{recursive:true,force:true});}
});
