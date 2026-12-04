import assert from 'node:assert/strict';
const base=process.env.DEPLOY_URL;
if(!base) throw new Error('Set DEPLOY_URL to the deployed site URL');
if(!['http:','https:'].includes(new URL(base).protocol)) throw new Error('Expected HTTP(S)');
let last;
for(let attempt=0;attempt<6;attempt++){
 try{
  for(const path of ['/','/style.css','/app.mjs','/course.mjs']){
   const response=await fetch(new URL(path,base),{signal:AbortSignal.timeout(10000)});
   assert.equal(response.status,200,`${path} must load`);
   const body=await response.text();
   if(path==='/') assert.match(body,/ABEK Systems/);
   if(path.endsWith('.mjs')) assert.match(response.headers.get('content-type'),/javascript/);
  }
  const health=await fetch(new URL('/health.json',base),{cache:'no-store',signal:AbortSignal.timeout(10000)});
  assert.equal(health.status,200);assert.equal((await health.json()).status,'ok');
  const response=await fetch(new URL('/version.json',base),{cache:'no-store',signal:AbortSignal.timeout(10000)});
  assert.equal(response.status,200);const release=await response.json();
  assert.ok(release.commit);assert.ok(release.version);assert.ok(release.build);
  if(process.env.EXPECTED_SHA) assert.equal(release.commit,process.env.EXPECTED_SHA,'Expected approved commit');
  console.log(JSON.stringify({checkedAt:new Date().toISOString(),url:base,...release,result:'passed'},null,2));process.exit(0);
 }catch(error){last=error;if(attempt<5) await new Promise(resolve=>setTimeout(resolve,2000));}
}
throw last;
