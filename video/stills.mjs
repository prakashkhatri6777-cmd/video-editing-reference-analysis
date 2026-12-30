import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const times = process.argv.slice(2).map(Number);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const bx = '/opt/pw-browsers/chromium_headless_shell';
const composition = await selectComposition({serveUrl, id: 'Main', browserExecutable: bx});
for (const t of times) {
  await renderStill({composition, serveUrl, frame: Math.round(t * 30), output: `out/stills/s_${String(t).padStart(6, '0')}.jpg`, imageFormat: 'jpeg', browserExecutable: bx, scale: 0.5});
  console.log('still', t);
}
