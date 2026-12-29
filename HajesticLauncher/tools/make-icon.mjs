/**
 * Build `resources/icons/<channel>.ico` (and `build/icon.ico` for
 * electron-builder) by rasterising the launcher logo with Electron's own
 * Chromium — no image tooling required.
 *
 * A Vista-era .ico may embed PNG payloads verbatim, so once the PNGs exist the
 * container is a 6-byte header plus one 16-byte directory entry per size.
 */
import fs from 'node:fs';
import path from 'node:path';
import { app, nativeImage, BrowserWindow } from 'electron';

const ROOT = 'D:/ShadowLaunch';
const SVG = path.join(ROOT, 'server/cdn/public/master/static/icons/launcher/logos/launcher/logo.svg');
const SIZES = [16, 24, 32, 48, 64, 128, 256];

function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);            // reserved
  header.writeUInt16LE(1, 2);            // type: icon
  header.writeUInt16LE(pngs.length, 4);  // image count

  const dir = Buffer.alloc(16 * pngs.length);
  let offset = header.length + dir.length;
  pngs.forEach(({ size, data }, i) => {
    const p = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, p);      // width  (0 == 256)
    dir.writeUInt8(size >= 256 ? 0 : size, p + 1);  // height
    dir.writeUInt8(0, p + 2);                       // palette
    dir.writeUInt8(0, p + 3);                       // reserved
    dir.writeUInt16LE(1, p + 4);                    // colour planes
    dir.writeUInt16LE(32, p + 6);                   // bits per pixel
    dir.writeUInt32LE(data.length, p + 8);
    dir.writeUInt32LE(offset, p + 12);
    offset += data.length;
  });

  return Buffer.concat([header, dir, ...pngs.map(p => p.data)]);
}

await app.whenReady();

const svg = fs.readFileSync(SVG, 'utf8');
const win = new BrowserWindow({ show: false, width: 256, height: 256, webPreferences: { offscreen: true } });

const pngs = [];
for (const size of SIZES) {
  const html = `<html><body style="margin:0;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;background:#111014">${svg.replace(/<svg /, `<svg width="${size}" height="${size}" `)}</body></html>`;
  await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  await win.webContents.setZoomFactor(1);
  win.setContentSize(size, size);
  await new Promise(r => setTimeout(r, 120));
  const image = await win.webContents.capturePage();
  const resized = image.resize({ width: size, height: size, quality: 'best' });
  pngs.push({ size, data: resized.toPNG() });
}

const ico = buildIco(pngs);
for (const out of [
  path.join(ROOT, 'build/icon.ico'),
  path.join(ROOT, 'resources/icons/latest.ico'),
  path.join(ROOT, 'resources/icons/beta.ico'),
  path.join(ROOT, 'resources/icons/alpha.ico'),
  path.join(ROOT, 'resources/icons/latest-global.ico'),
]) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, ico);
  console.log('wrote', out, ico.length, 'bytes');
}

app.quit();
