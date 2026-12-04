import {execFileSync} from 'node:child_process';
import {readdir} from 'node:fs/promises';
for(const folder of ['src','scripts','test']) for(const file of await readdir(folder)) if(file.endsWith('.mjs')) execFileSync(process.execPath,['--check',`${folder}/${file}`],{stdio:'inherit'});
console.log('JavaScript syntax checks passed');
