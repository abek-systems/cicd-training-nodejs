import {cp,mkdir,writeFile,readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const pkg=JSON.parse(await readFile('package.json','utf8'));
let commit=process.env.GITHUB_SHA || process.env.BUILD_COMMIT;
if(!commit) {try{commit=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();}catch{commit='local-uncommitted';}}
await mkdir('dist',{recursive:true});
for(const file of ['index.html','style.css','app.mjs','course.mjs']) await cp(`src/${file}`,`dist/${file}`);
await writeFile('dist/version.json',JSON.stringify({version:pkg.version,commit,build:process.env.GITHUB_RUN_ID || 'local',builtAt:new Date().toISOString()},null,2)+'\n');
await writeFile('dist/health.json',JSON.stringify({status:'ok'})+'\n');
await writeFile('dist/_headers',`/version.json
  Cache-Control: no-store
/health.json
  Cache-Control: no-store
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'
`);
console.log(`Built ${pkg.name} ${pkg.version} (${commit})`);
