import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {Script} from 'node:vm';
const url=name=>new URL(name,import.meta.url);
const read=name=>readFileSync(url(name),'utf8');
const html=read('page.html');
const js=[...html.matchAll(/<script defer src="\.\/(.*?)"/g)].map(m=>m[1]);
if(js.length!==6)throw Error('Script list incomplete');
new Script(js.map(read).join('\n'));
for(const name of ['isles','voyage','storm','atlas','crew','legends','eclipse']){
 if(!existsSync(url('art/'+name+'.js'))||!existsSync(url(name+'.png')))throw Error(name);
}
for(const file of ['index.html','雾海燃灯.html'])writeFileSync(url(file),html);
export const result={bytes:Buffer.byteLength(html),scripts:js};