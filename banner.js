// Original pixel-art banner for Anderson's GitHub profile.
// Run with `node banner.js` to regenerate assets/aventura.gif and preview.png.
const fs = require('fs');
const zlib = require('zlib');

const W = 600, H = 180, FRAMES = 48;
const colors = [
  '#1b1b32','#27223f','#382b52','#50375e','#6b4669','#8c5a75',
  '#b6757d','#d99381','#edb28a','#f6d59d','#fff0c0',
  '#29354f','#364962','#48657a','#638a8c','#8db3a0',
  '#263b43','#34564e','#4b7255','#6c925e','#a9b773',
  '#382e3c','#514149','#775348','#a76b4b','#cf8b55',
  '#212639','#f9e4b1','#e78278','#b8a6c2','#f5c66f','#ffffff',
];
const rgb = colors.map(h => [1,3,5].map(i => parseInt(h.slice(i,i+2),16)));
const key = (x,y) => y*W+x;
let p;
function rect(x,y,w,h,c){ x=Math.floor(x);y=Math.floor(y);for(let yy=Math.max(0,y);yy<Math.min(H,y+h);yy++)for(let xx=Math.max(0,x);xx<Math.min(W,x+w);xx++)p[key(xx,yy)]=c; }
function dot(x,y,c){rect(x,y,1,1,c)}
function poly(points,c){let ys=points.map(q=>q[1]);for(let y=Math.max(0,Math.ceil(Math.min(...ys)));y<Math.min(H,Math.max(...ys));y++){let xs=[];for(let i=0;i<points.length;i++){let a=points[i],b=points[(i+1)%points.length];if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))xs.push(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)rect(Math.ceil(xs[i]),y,Math.ceil(xs[i+1])-Math.ceil(xs[i]),1,c);}}
function disk(cx,cy,r,c){for(let y=-r;y<=r;y++){let dx=Math.floor(Math.sqrt(Math.max(0,r*r-y*y)));rect(cx-dx,cy+y,2*dx+1,1,c)}}
function sparkle(x,y,c){rect(x-1,y,3,1,c);rect(x,y-1,1,3,c)}
function tree(x,y,scale=1){let s=scale;rect(x-2*s,y-14*s,4*s,20*s,21);poly([[x,y-31*s],[x-13*s,y-10*s],[x+13*s,y-10*s]],16);poly([[x,y-37*s],[x-11*s,y-19*s],[x+11*s,y-19*s]],17);rect(x-2*s,y-32*s,4*s,3*s,18);rect(x+4*s,y-20*s,2*s,2*s,19)}
function cloud(x,y){rect(x,y,35,5,7);rect(x+5,y-5,26,5,7);rect(x+11,y-8,12,3,8);rect(x+3,y+5,23,2,6)}
function castle(){
  // A quiet destination in the distance, with warm lit windows.
  rect(496,63,54,43,2);rect(505,55,15,50,2);rect(535,51,13,54,2);
  rect(502,57,18,5,3);rect(532,53,19,5,3);
  for(const x of [505,511,517,535,542,548])rect(x,50,4,7,2);
  rect(510,71,5,9,9);rect(539,67,5,9,9);rect(521,83,5,11,9);
  rect(510,79,5,2,24);rect(539,75,5,2,24);
  poly([[493,105],[555,105],[568,116],[482,116]],11);
}
function hero(t){
  const x=288+Math.round(8*Math.sin(t*2*Math.PI)), jump=Math.max(0,Math.sin(t*4*Math.PI));
  const y=124-Math.round(7*jump), leg=(Math.floor(t*FRAMES/4)%2);
  rect(x-8,y+8,5,8,26);rect(x+2,y+8,5,8,26);
  rect(x-9,y+15+(leg?1:0),7,3,1);rect(x+1,y+15+(leg?0:1),8,3,1);
  rect(x-11,y-4,5,13,24);rect(x-8,y-6,15,16,18);rect(x-6,y-7,10,4,20);
  rect(x+6,y-4,4,10,25);rect(x+8,y+5,4,3,9);
  rect(x-6,y-19,13,13,8);rect(x-8,y-19,17,5,21);rect(x-6,y-23,15,5,21);
  rect(x-5,y-13,3,2,0);rect(x+2,y-13,3,2,0);rect(x-1,y-8,3,1,24);
  rect(x+7,y-16,6,2,28);
}
function frame(i){
  p=new Uint8Array(W*H);let t=i/FRAMES;
  for(let y=0;y<H;y++)rect(0,y,W,1,y<20?0:y<43?1:y<69?2:y<97?3:y<122?4:5);
  // Pixelated sunset, stars and slow-moving clouds.
  disk(449,69,30,7);disk(449,69,25,8);disk(449,69,19,9);
  for(let y=96;y<110;y+=4)rect(425+(y%8)*2,y,47-(y-96)*2,2,6);
  for(const [x,y] of [[26,23],[72,38],[135,18],[215,33],[371,16],[530,22],[568,44]])
    sparkle(x,y,(i+Math.floor(x/9))%19<4?9:29);
  cloud(((64-i*.6+W)%W),49);cloud(((242-i*.35+W)%W),34);cloud(((534-i*.45+W)%W),43);
  poly([[0,91],[65,55],[122,88],[195,56],[264,94],[342,62],[411,92],[507,57],[600,92],[600,135],[0,135]],11);
  poly([[0,112],[76,80],[158,116],[236,75],[307,116],[375,81],[480,119],[560,83],[600,96],[600,144],[0,144]],12);
  poly([[0,128],[70,101],[138,123],[213,91],[296,127],[383,98],[446,127],[522,97],[600,124],[600,155],[0,155]],13);
  // Terraces and castle convey a game level without a synthetic interface.
  castle();
  poly([[0,127],[46,123],[98,131],[162,120],[226,128],[302,120],[358,129],[425,119],[476,130],[539,118],[600,126],[600,180],[0,180]],16);
  for(const [x,y,s] of [[24,126,1],[83,128,1],[164,124,1],[394,124,1],[470,128,1],[575,128,1]])tree(x,y,s);
  poly([[0,141],[80,138],[147,143],[221,136],[319,143],[402,137],[489,145],[560,138],[600,142],[600,180],[0,180]],17);
  poly([[0,149],[73,145],[151,151],[226,144],[311,150],[401,145],[498,153],[600,146],[600,180],[0,180]],18);
  rect(0,153,W,27,21);rect(0,150,W,5,20);rect(0,155,W,4,19);
  for(let x=0;x<W;x+=37){rect(x+10,159,19,2,22);rect(x+5,165,12,2,22);rect(x+24,172,11,2,22);}
  // Winding stone trail, grasses, flowers and collectible coins.
  poly([[210,180],[237,154],[333,154],[363,180]],22);
  for(let x=229;x<343;x+=23){rect(x,160+(x%3)*5,14,3,23);rect(x+5,164+(x%3)*5,6,2,24);}
  for(const [x,y] of [[12,151],[101,150],[187,152],[360,151],[439,151],[554,150]]){
    rect(x,y-5,2,6,20);rect(x+3,y-3,2,4,19);dot(x+8,y-5,28);dot(x+8,y-6,27);
  }
  for(const [x,y] of [[335,92],[354,78],[377,91]]){
    disk(x,y+Math.round(Math.sin(t*2*Math.PI+x)*2),4,30);rect(x-1,y-3,2,6,9);
  }
  hero(t);
  for(const [x,y] of [[107,106],[191,94],[401,91],[565,108]]){
    let yy=y+Math.round(Math.sin(t*2*Math.PI+x)*2);dot(x,yy,9);dot(x+1,yy-1,30);
  }
  return p;
}
function lzw(data){
  const min=6, clear=1<<min, end=clear+1;let dict,codeSize,next,bitBuf=0,bits=0,out=[];
  function put(v){bitBuf|=v<<bits;bits+=codeSize;while(bits>=8){out.push(bitBuf&255);bitBuf>>>=8;bits-=8;}}
  function reset(){dict=new Map();for(let n=0;n<clear;n++)dict.set(String.fromCharCode(n),n);next=end+1;codeSize=min+1;}
  reset();put(clear);let word=String.fromCharCode(data[0]);
  for(let i=1;i<data.length;i++){
    let k=String.fromCharCode(data[i]),wk=word+k;
    if(dict.has(wk)){word=wk;continue;}
    put(dict.get(word));
    if(next<4096){dict.set(wk,next++);if(next===(1<<codeSize)+1 && codeSize<12)codeSize++;}
    else {put(clear);reset();}
    word=k;
  }
  put(dict.get(word));put(end);if(bits)out.push(bitBuf&255);
  return Buffer.from(out);
}
function gif(frames){
  const chunks=[],u16=n=>Buffer.from([n&255,n>>8]);
  chunks.push(Buffer.from('GIF89a'),u16(W),u16(H),Buffer.from([0xf4,0,0]));
  chunks.push(Buffer.from(rgb.flat()));
  chunks.push(Buffer.from([0x21,0xff,11]),Buffer.from('NETSCAPE2.0'),Buffer.from([3,1,0,0,0]));
  for(const f of frames){
    chunks.push(Buffer.from([0x21,0xf9,4,0x08,8,0,0,0,0x2c]),u16(0),u16(0),u16(W),u16(H),Buffer.from([0,6]));
    const compressed=lzw(f);for(let pos=0;pos<compressed.length;pos+=255){let b=compressed.subarray(pos,pos+255);chunks.push(Buffer.from([b.length]),b);}chunks.push(Buffer.from([0]));
  }
  chunks.push(Buffer.from([0x3b]));return Buffer.concat(chunks);
}
function png(f){
  const raw=Buffer.alloc(H*(W*3+1));for(let y=0;y<H;y++)for(let x=0;x<W;x++){let off=y*(W*3+1)+1+x*3;for(let c=0;c<3;c++)raw[off+c]=rgb[f[key(x,y)]][c];}
  const crcTable=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
  function chunk(type,data){let len=Buffer.alloc(4);len.writeUInt32BE(data.length);let body=Buffer.concat([Buffer.from(type),data]);let crc=0xffffffff;for(let b of body)crc=crcTable[(crc^b)&255]^(crc>>>8);let tail=Buffer.alloc(4);tail.writeUInt32BE((crc^0xffffffff)>>>0);return Buffer.concat([len,body,tail]);}
  let ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(W,0);ihdr.writeUInt32BE(H,4);ihdr[8]=8;ihdr[9]=2;
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
}
fs.mkdirSync('assets',{recursive:true});
const frames=Array.from({length:FRAMES},(_,i)=>frame(i));
fs.writeFileSync('assets/aventura.gif',gif(frames));
fs.writeFileSync('preview.png',png(frames[8]));
console.log(`GIF: ${(fs.statSync('assets/aventura.gif').size/1024).toFixed(0)} KiB`);
