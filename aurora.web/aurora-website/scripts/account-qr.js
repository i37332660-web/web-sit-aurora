(()=>{'use strict';
 window.MajAccountQR={render(container,uri){
  container.replaceChildren();container.hidden=true;
  if(typeof uri!=='string'||uri.length>2048)throw Error('Не удалось подготовить QR-код.');
  const url=new URL(uri);if(url.protocol!=='otpauth:'||url.hostname!=='totp'||!/^[A-Z2-7]{16,128}$/.test(url.searchParams.get('secret')||''))throw Error('Не удалось подготовить QR-код.');
  if(typeof window.qrcode!=='function')throw Error('QR-код недоступен. Введи ключ вручную.');
  const matrix=window.qrcode(0,'M');matrix.addData(uri,'Byte');matrix.make();
  const count=matrix.getModuleCount(),quiet=4,scale=Math.max(4,Math.ceil(240/(count+quiet*2))),size=(count+quiet*2)*scale,canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;canvas.className='authenticator-qr';canvas.setAttribute('role','img');canvas.setAttribute('aria-label','QR-код для подключения Google Authenticator');canvas.style.cssText='display:block;width:min(240px,100%);height:auto;background:white;border-radius:10px;margin:12px 0';
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('QR-код недоступен. Введи ключ вручную.');ctx.imageSmoothingEnabled=false;ctx.fillStyle='#ffffff';ctx.fillRect(0,0,size,size);ctx.fillStyle='#000000';
  for(let row=0;row<count;row++)for(let col=0;col<count;col++)if(matrix.isDark(row,col))ctx.fillRect((col+quiet)*scale,(row+quiet)*scale,scale,scale);
  container.append(canvas);container.hidden=false;return canvas;
 }};
})();
