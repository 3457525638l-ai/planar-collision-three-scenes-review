import puppeteer from 'puppeteer-core';
import {spawn} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
const root=path.dirname(fileURLToPath(import.meta.url)),chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const ffmpeg=process.env.FFMPEG_EXE;if(!ffmpeg)throw Error('FFMPEG_EXE is required');
const browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--allow-file-access-from-files','--disable-gpu-sandbox']});
const page=await browser.newPage();await page.goto(pathToFileURL(path.join(root,'render3d.html')).href,{waitUntil:'load'});await page.waitForFunction(()=>window.ready===true);
const slugs=['offcenter_block_disk','spinning_bar_wall','slider_hinged_door'];
async function encode(si,kind){const branch=kind==='true'?'true':'counterfactual',out=path.join(root,'assets',`${slugs[si]}--${kind}.mp4`),mask=kind==='mask';const args=['-y','-loglevel','error','-f','image2pipe','-vcodec','png','-framerate','24','-i','-','-an','-c:v',mask?'libx264rgb':'libx264'];if(mask)args.push('-qp','0','-pix_fmt','rgb24');else args.push('-crf','17','-pix_fmt','yuv420p','-movflags','+faststart');args.push('-g','1',out);const proc=spawn(ffmpeg,args,{stdio:['pipe','inherit','inherit']});console.log('render',path.basename(out));for(let f=0;f<120;f++){const url=await page.evaluate((a)=>window.renderFrame(...a),[si,branch,kind,f]);const buf=Buffer.from(url.slice(url.indexOf(',')+1),'base64');if(!proc.stdin.write(buf))await new Promise(r=>proc.stdin.once('drain',r))}proc.stdin.end();await new Promise((resolve,reject)=>proc.on('close',c=>c===0?resolve():reject(Error(`ffmpeg ${c}`))))}
const onlyScene=process.env.ONLY_SCENE==null?null:Number(process.env.ONLY_SCENE),onlyKind=process.env.ONLY_KIND||null;
for(let si=0;si<3;si++)for(const kind of ['true','counterfactual','mask','overlay'])if((onlyScene==null||si===onlyScene)&&(!onlyKind||kind===onlyKind))await encode(si,kind);
await browser.close();console.log('3D render complete');
