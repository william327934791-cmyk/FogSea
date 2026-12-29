// Optional artwork preparation. The browser needs no dependencies.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {PNG} from 'pngjs';
import jpeg from 'jpeg-js';
const url=file=>new URL(file,import.meta.url);
mkdirSync(url('art/'),{recursive:true});
const keys={};
for(const key of ['atlas','isles','legends','crew','voyage','eclipse','storm']){
 const image=PNG.sync.read(readFileSync(url(key+'.png')));
 const output=jpeg.encode(image,94).data;
 keys[key]=createHash('sha256').update(output).digest('hex').slice(0,16);
 writeFileSync(url('art/'+key+'.js'),'MistArt.install("'+key+'","'+keys[key]+'","'+output.toString('base64')+'");\n')
}
writeFileSync(url('art/versions.js'),'const MIST_IMAGES='+JSON.stringify(keys)+';\n');
