// node pack.mjs <bake dir> <assets/live>   (needs: npm i sharp)
import sharp from 'sharp';import fs from 'fs';
const[,,I,O]=process.argv,BG={'08-aura':'#0d4f94','01-colon':'#005EA7','02-navy-metal':'#354E9E','03-silver-rings':'#E2E7EE','06-nile':'#005EA7','09-halftone':'#F7FAFD','g5-frost-fade':'#8fa9cc'};
const uri=async(p,q)=>'data:image/webp;base64,'+(await p.webp({quality:q,alphaQuality:90}).toBuffer()).toString('base64');
for(const k in BG){let a=sharp(`${I}/${k}_a.png`).flatten({background:BG[k]});
 if(k[0]==='g'){const g=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="1292"><linearGradient id="g"><stop offset=".08" stop-color="#C6D8EC"/><stop offset=".36" stop-color="#8FB0D8"/><stop offset=".7" stop-color="#1F5BA6"/><stop offset="1" stop-color="#0F4390"/></linearGradient><rect width="2048" height="1292" fill="url(#g)"/></svg>');a=sharp(await a.composite([{input:g,blend:'multiply'}]).png().toBuffer())}
 const o={a:await uri(a,88),m:await uri(sharp(`${I}/${k}_m.png`).flatten({background:'#004c00'}).resize(1024),90),n:await uri(sharp(`${I}/${k}_n.png`).flatten({background:'#8080ff'}).resize(1536),93)};
 fs.writeFileSync(`${O}/${k}.js`,`(self.OBL??={})['${k}']=${JSON.stringify(o)}`);console.log(k,Object.values(o).map(s=>s.length>>10).join(' '),'KB')}
fs.writeFileSync(`${O}/coin.js`,'(self.OBL??={}).coin='+fs.readFileSync(`${I}/coin.json`));
