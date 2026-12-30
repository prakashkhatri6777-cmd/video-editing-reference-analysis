// Scans public/logos for user-supplied logo files and writes src/logos.ts
const fs=require('fs');const names=['claude','remotion','ffmpeg','nodejs'];
const files=fs.readdirSync('public/logos');const out={};
for(const n of names){const f=files.find(x=>x.toLowerCase().startsWith(n+'.')&&/\.(png|svg|webp|jpg|jpeg)$/i.test(x));out[n]=f?'logos/'+f:null;}
fs.writeFileSync('src/logos.ts','export const LOGOS: Record<string, string|null> = '+JSON.stringify(out,null,1)+';\n');console.log(out);
