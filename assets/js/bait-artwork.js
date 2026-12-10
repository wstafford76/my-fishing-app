/* CP-061 candidate: bait-only artwork, local origin at nose, nominal length 64. */
(function(root){
"use strict";
function draw(c,type,x,y,angle,scale,t){
 c.save();c.translate(x,y);c.rotate(angle||0);c.scale(scale||1,scale||1);
 const k=Math.sin((t||0)*7)*3;
 function shape(fill,stroke,fn){c.beginPath();fn();c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.8;c.stroke();}}
 function line(color,w,fn){c.beginPath();fn();c.strokeStyle=color;c.lineWidth=w;c.stroke();}
 function eye(x,y){c.beginPath();c.arc(x,y,2,0,Math.PI*2);c.fillStyle='#17212a';c.fill();c.beginPath();c.arc(x-.5,y-.6,.6,0,Math.PI*2);c.fillStyle='#fff';c.fill();}
 if(type==='shrimp'||type==='plastic-shrimp'){
 const live=type==='shrimp',g=c.createLinearGradient(0,-12,0,18);g.addColorStop(0,live?'#827f6e':'#a34e29');g.addColorStop(.45,live?'#ded4bd':'#edaa70');g.addColorStop(1,live?'#b8a28b':'#c47743');
 if(live){for(const z of [-1,1])line('#c4ad8e',.65,()=>{c.moveTo(7,-5);c.bezierCurveTo(-10,-19*z,-24,-18*z,-34,-9*z);});}
 for(let i=0;i<6;i++){let a=13+i*4;line('#b7a28c',.9,()=>{c.moveTo(a,6);c.lineTo(a-3,13);c.lineTo(a-8,16+k*.4);});}
 shape(g,'#8b7865',()=>{c.moveTo(-5,-4);c.lineTo(7,-8);c.quadraticCurveTo(19,-15,29,-8);c.lineTo(29,5);c.quadraticCurveTo(13,10,7,2);c.lineTo(-5,-4);});
 for(let i=0;i<5;i++){const a=27+i*6,b=-6+i*i*.65; c.save();c.translate(a,b);c.rotate(i*.13);shape(g,'#99816d',()=>{c.moveTo(-2,-3);c.quadraticCurveTo(5,-6,9,-1);c.lineTo(8,8-i*.7);c.quadraticCurveTo(2,10-i*.7,-2,7);});c.restore();}
 c.save();c.translate(55,9+k*.4);c.rotate(.7);for(const z of [-1,0,1])shape(g,'#9d8069',()=>{c.moveTo(0,0);c.quadraticCurveTo(9,z*5-4,16,z*7);c.quadraticCurveTo(12,z*5+4,0,0);});c.restore();if(live)eye(7,-6);
 }else if(type==='paddle-tail'){
 const g=c.createLinearGradient(0,-10,0,10);g.addColorStop(0,'#788d93');g.addColorStop(.45,'#c9d6d3');g.addColorStop(1,'#f1ebd8');
 shape(g,'#718080',()=>{c.moveTo(0,0);c.quadraticCurveTo(4,-8,15,-9);c.bezierCurveTo(31,-9,40,-4,49,-2);c.lineTo(56,-1+k);c.lineTo(56,3+k);c.lineTo(48,3);c.quadraticCurveTo(22,12,7,7);c.quadraticCurveTo(0,5,0,0);});
 shape('#a8c94b','#718a36',()=>{c.moveTo(54,-1+k);c.quadraticCurveTo(59,-2+k,60,-10+k);c.quadraticCurveTo(68,-12+k,69,-5+k);c.lineTo(66,12+k);c.quadraticCurveTo(60,16+k,57,10+k);c.lineTo(54,3+k);});
 for(let i=0;i<24;i++){c.fillStyle='rgba(255,255,255,.5)';c.fillRect(6+i*13%40,-4+i*7%9,.6,.6);}
 }else if(type==='creature'){
 shape('#657342','#3e4b2c',()=>{c.moveTo(0,0);c.quadraticCurveTo(7,-8,22,-7);c.lineTo(43,-5);c.quadraticCurveTo(49,0,43,5);c.lineTo(22,7);c.quadraticCurveTo(7,8,0,0);});
 for(const z of [-1,1]){for(let i=0;i<3;i++)line('#78864a',2,()=>{c.moveTo(14+i*8,z*5);c.quadraticCurveTo(10+i*8,z*13,20+i*8,z*16);});shape('#77874b','#46552e',()=>{c.moveTo(38,z*4);c.quadraticCurveTo(49,z*10,55,z*18);c.quadraticCurveTo(70,z*22,72,z*10+k);c.quadraticCurveTo(60,z*12,57,z*5);c.lineTo(43,z*2);});}
 for(let i=0;i<7;i++)line('#46552e',.8,()=>{c.moveTo(10+i*5,-5);c.lineTo(10+i*5,5);});
 }else if(type==='crawfish'){
 const g=c.createLinearGradient(0,-12,0,12);g.addColorStop(0,'#542c23');g.addColorStop(.45,'#b46a43');g.addColorStop(1,'#713c2c');
 for(let i=0;i<4;i++)for(const z of [-1,1])line('#a56a48',1.8,()=>{c.moveTo(15+i*5,z*5);c.lineTo(10+i*6,z*14);c.lineTo(18+i*6,z*18);});
 for(const z of [-1,1]){line('#a86c48',3,()=>{c.moveTo(13,z*5);c.lineTo(2,z*13);c.lineTo(-8,z*13);});shape(g,'#61382b',()=>{c.moveTo(-7,z*10);c.quadraticCurveTo(-20,z*6,-24,z*13);c.lineTo(-15,z*15);c.lineTo(-24,z*21);c.quadraticCurveTo(-12,z*25,-7,z*10);});line('#c19b76',.7,()=>{c.moveTo(3,z*3);c.quadraticCurveTo(-15,z*9,-30,z*5);});}
 shape(g,'#58392b',()=>{c.moveTo(0,0);c.quadraticCurveTo(12,-13,30,-9);c.lineTo(53,-5);c.lineTo(62,-11);c.lineTo(65,0);c.lineTo(62,11);c.lineTo(53,5);c.lineTo(30,9);c.quadraticCurveTo(12,13,0,0);});
 for(let i=0;i<5;i++)line('#d08a60',1,()=>{let a=30+i*5;c.moveTo(a,-8+i*.7);c.quadraticCurveTo(a+4,0,a,8-i*.7);});eye(5,-4);eye(5,4);
 }else if(type==='shrimp'||type==='plastic-shrimp'){
 const live=type==='shrimp',g=c.createLinearGradient(0,-8,0,10);g.addColorStop(0,live?'#a99b87':'#b65c35');g.addColorStop(.5,live?'#e4d3b6':'#ed9860');g.addColorStop(1,live?'#c8aa8e':'#d87b45');
 if(live)line('#c9ad91',.8,()=>{c.moveTo(3,-2);c.quadraticCurveTo(24,-22,70,-12+k);c.moveTo(3,0);c.quadraticCurveTo(35,-12,73,-3+k);});
 shape(g,'#887765',()=>{c.moveTo(0,0);c.lineTo(12,-6);c.quadraticCurveTo(28,-9,42,-3);c.quadraticCurveTo(53,1,56,8+k);c.lineTo(65,4+k);c.lineTo(63,15+k);c.lineTo(54,13+k);c.quadraticCurveTo(38,5,20,6);c.quadraticCurveTo(8,6,0,0);});
 for(let i=0;i<5;i++){let a=19+i*7;line('#9b806a',.8,()=>{c.moveTo(a,-5+i*.8);c.quadraticCurveTo(a+3,0,a-1,6+i*.6);});line('#bda38b',.9,()=>{c.moveTo(a,5);c.lineTo(a-3+k,12);});}if(live){eye(7,-2);shape('rgba(86,65,49,.42)',null,()=>{c.moveTo(12,-3);c.quadraticCurveTo(24,-5,27,1);c.quadraticCurveTo(18,4,12,-3);});for(let i=0;i<22;i++){c.fillStyle='rgba(102,77,55,.25)';c.beginPath();c.arc(12+(i*17%39),-3+(i*11%8),.45,0,Math.PI*2);c.fill();}for(const z of [-1,1])line('#e5c8a5',.7,()=>{c.moveTo(55,9+k);c.lineTo(63,9+k+z*4);});}else{for(let i=0;i<30;i++){c.fillStyle=i%3?'rgba(255,222,164,.6)':'#70462f';c.fillRect(12+i*13%40,-3+i*7%8,.7,.7);}}
 }else if(type==='mullet'||type==='mud-minnow'||type==='paddle-tail'){
 const plastic=type==='paddle-tail',mud=type==='mud-minnow',g=c.createLinearGradient(0,-10,0,10);g.addColorStop(0,plastic?'#9ca9b1':mud?'#696b43':'#52636a');g.addColorStop(.5,plastic?'#f4f1df':mud?'#b8b083':'#b9c8c9');g.addColorStop(1,'#e8e5d4');
 shape(plastic?'#a3c746':'#788b89','#53666b',()=>{c.moveTo(49,-3);c.lineTo(64,-10+k);c.lineTo(plastic?66:59,k);c.lineTo(64,10+k);c.lineTo(49,3);});
 shape(g,'#68797b',()=>{c.moveTo(0,0);c.quadraticCurveTo(12,-11,30,-8);c.quadraticCurveTo(44,-6,53,-3);c.lineTo(53,3);c.quadraticCurveTo(25,13,8,6);c.closePath();});
 if(!plastic){for(let i=0;i<6;i++)for(let j=0;j<3;j++){let a=17+i*5,b=-4+j*4;line(mud?'rgba(69,66,39,.55)':'rgba(76,101,107,.35)',.55,()=>{c.moveTo(a,b-2);c.quadraticCurveTo(a+3,b,a,b+2);});}shape('#839b9b','#53666b',()=>{c.moveTo(19,-7);c.lineTo(24,-15);c.lineTo(30,-8);c.moveTo(36,-7);c.lineTo(40,-12);c.lineTo(46,-5);});shape('#91a3a1','#53666b',()=>{c.moveTo(17,3);c.lineTo(29,10);c.lineTo(24,3);});eye(6,-2);line('#718080',.8,()=>{c.moveTo(13,-6);c.quadraticCurveTo(18,0,13,6);c.moveTo(19,0);c.lineTo(49,0);});}
 }else if(type==='cut-shrimp'){
 const g=c.createLinearGradient(0,-9,0,12);g.addColorStop(0,'#b98b73');g.addColorStop(.5,'#f1d7c1');g.addColorStop(1,'#d49c87');shape(g,'#9c7665',()=>{c.moveTo(0,-7);c.quadraticCurveTo(19,-13,35,-5);c.lineTo(48,8);c.lineTo(39,15);c.quadraticCurveTo(18,5,0,8);c.lineTo(3,1);});for(let i=0;i<5;i++)line('#c08c76',1,()=>{c.moveTo(9+i*7,-8+i);c.quadraticCurveTo(13+i*7,0,8+i*7,7+i);});
 }else if(type==='cut-mullet'){
 shape('#c78e83','#775b56',()=>{c.moveTo(0,-8);c.lineTo(39,-10);c.quadraticCurveTo(54,0,42,12);c.lineTo(3,9);});
 shape('#b8c4bc','#657674',()=>{c.moveTo(0,-8);c.lineTo(39,-10);c.lineTo(45,-4);c.lineTo(2,-2);});
 }else if(type==='crab'){
 const col='#537e91';
 for(let i=0;i<4;i++)for(const sign of [-1,1])line(col,3,()=>{c.moveTo(19+i*8,sign*7);c.lineTo(12+i*10,sign*17);c.lineTo(17+i*10,sign*22);});
 const shell=c.createLinearGradient(0,-16,0,16);shell.addColorStop(0,'#435c4b');shell.addColorStop(.5,'#82977a');shell.addColorStop(1,'#526c64');shape(shell,'#425c60',()=>{c.moveTo(5,-7);c.lineTo(12,-13);c.lineTo(20,-15);c.lineTo(29,-25);c.lineTo(35,-16);c.quadraticCurveTo(49,-13,52,0);c.quadraticCurveTo(49,13,35,16);c.lineTo(29,25);c.lineTo(20,15);c.lineTo(12,13);c.lineTo(5,7);});
 for(const sign of [-1,1])shape(col,'#425c60',()=>{c.moveTo(12,sign*7);c.lineTo(0,sign*17);c.lineTo(-8,sign*12);c.lineTo(-4,sign*22);c.lineTo(8,sign*24);c.lineTo(18,sign*10);});
 }else if(['nightcrawler','stick-worm','finesse-worm','creature'].includes(type)){
 const natural=type==='nightcrawler',col=natural?'#a66d59':'#667c42';
 line('#443e32',type==='finesse-worm'?5:8,()=>{c.moveTo(0,0);c.bezierCurveTo(20,-5,38,8+k,64,k);});
 line(col,type==='finesse-worm'?3.5:6,()=>{c.moveTo(0,0);c.bezierCurveTo(20,-5,38,8+k,64,k);});
 if(natural){for(let i=1;i<21;i++){let a=i*3;let u=a/64,b=3*(1-u)*(1-u)*u*(-5)+3*(1-u)*u*u*(8+k)+u*u*u*k;line('rgba(77,42,37,.55)',.6,()=>{c.moveTo(a,b-2.5);c.lineTo(a,b+2.5);});}}else{for(let i=0;i<20;i++){c.fillStyle='rgba(215,205,133,.6)';c.fillRect(4+i*3,Math.sin(i)*1.4+1,.7,.7);}}if(type==='creature')for(let i=0;i<4;i++)for(const sign of [-1,1])line(col,3,()=>{c.moveTo(14+i*8,0);c.quadraticCurveTo(18+i*8,sign*12,24+i*8,sign*9);});
 }else {c.restore();return false;}
 c.restore();return true;
}
root.ModusCastBait={draw,types:['shrimp','plastic-shrimp','mullet','mud-minnow','paddle-tail','cut-mullet','cut-shrimp','crab','crawfish','nightcrawler','stick-worm','finesse-worm','creature']};
})(globalThis);
