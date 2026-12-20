// Optional web export. Source PNGs and the standalone game keep their original bytes.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
process.chdir(path.join(__dirname,'..'));
fs.mkdirSync('site/assets',{recursive:true});
(async () => {
 for (const name of ['cover','crew','foes']) {
   const result = await sharp('art/'+name+'.png').webp({quality:90,effort:5}).toFile('site/assets/'+name+'.webp');
   console.log(name, result.width, result.height, result.size);
 }
})().catch(e=>{console.error(e);process.exitCode=1});
