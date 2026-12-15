/* ModusCast CP-061: canonical terminal tackle and shared artwork. */
(function(){'use strict';
 const shrimp="data:image/webp;base64,UklGRpICAABXRUJQVlA4WAoAAAAQAAAAXwAALwAAQUxQSOEAAAARDzD/ERECirVty5R7FHd3J7uPRSJLgB24y/9FHJY0GacRNWpjBnuQ///xHtH/CeAfNj43CcuFkXwORlKO3ZUkRW3isrVJ2HkAI/sUIOFQAxgHC7hzkAdenFI+UXvjlAPcfXiUokDiw7NkATMJ6f6p6kUeqJY0vRC6kw92pdvxUMgoBdNoPV2MhnqMaohdNr8ct4ZaUBTqO8dPWnpGeLFgu7Bsb6Tn1GawMm1veMR4ngQj62k7Q6d4EgXQsp66ySnc+aB0OTUb4DQFUgdSMz/EXZkUyFy2IwX8Jhe37mpd/Y0AVlA4IIoBAABwCgCdASpgADAAPwF2tVQrJr+/pzQKS/AgCWQGcAz1XsWR5tlZoN8KdBlW98UJZwb5wkPFrayxWYifIrsoDpg7vqN3yuT0apYRQkrDXiZ4FVJ1+gRNz5YOa18t6AD+93mY/5XbRLnWQlqTvPDXvIo/pkixYPTvmUyLKmOCueCI8guPkPBBTAhg0/S/itoKSvi34fyfC4nCFY+TkJchxdbVD8AAOfOvsUpLjUcodm/tneJlrRUL7IC3HOW+1cNgjCrBCMaboGTEkFV+mFqcT1Pg16X5BkDGUP7OuW6iYsb538ets86RFQ0CbV7i+veR0sZIplK/WwzoGj68gb4Js6FaztSepyNPJ6IonnyjnzvmH4pvG2mwW4W/DhxpEiBVmPWodgT27lDjKPj/Iun/FTFavbZWKZtswTLmzZaxoAD/fikdZ6gsv/8qGCdydx+P5OLH+Dya9xsb//GS6H/7oJ/9m9//3lIvV1O5ECtZiB0obXuoEGXynmgvGuFN/mtEubbO38dSlD4WIAAA";
 function traceHook(c,type,part='all',scale=1){
   // Same contours at every rig; a scale factor changes hook size, not its shape.
   c.save(); c.scale(scale,scale); c.beginPath();
   if(part==='all'||part==='body'){
     if(type==='circle'){ c.moveTo(2.4,-0.4);c.quadraticCurveTo(13.5,-2.2,23.5,1.5);c.bezierCurveTo(30.5,4.2,30.5,16.5,21,18.2);c.bezierCurveTo(13.5,19.5,10.5,13.5,14.2,7.8); }
     else {c.moveTo(2.6,0);c.lineTo(25,0);c.bezierCurveTo(32.5,0,32.5,16,24.5,16);c.lineTo(13.5,16);}
   }
   if(part==='all'||part==='barb'){
     if(type==='circle'){c.moveTo(14.2,7.8);c.lineTo(17.5,4);c.lineTo(16.6,7.4);}
     else {c.moveTo(18.5,16);c.lineTo(11,16);c.lineTo(14.6,13.5);}
   }
   c.restore();
 }
 function paintHook(c,type,options={}){
   const size=options.scale||1, gold=!!options.gold;
   c.save();c.lineCap='round';c.lineJoin='round';
   const steel=c.createLinearGradient(0,-3,0,20*size);
   steel.addColorStop(0,gold?'#fff0a2':'#b9bfc1');steel.addColorStop(.22,gold?'#a67816':'#444b50');steel.addColorStop(.55,gold?'#77520e':'#232a2e');steel.addColorStop(.8,gold?'#f7d86d':'#9ca3a6');steel.addColorStop(1,gold?'#866526':'#45494d');
   traceHook(c,type,'body',size);c.strokeStyle='#11171b';c.lineWidth=3.2*size;c.stroke();c.strokeStyle=steel;c.lineWidth=2.25*size;c.stroke();
   traceHook(c,type,'barb',size);c.strokeStyle='#11171b';c.lineWidth=2.2*size;c.stroke();c.strokeStyle=steel;c.lineWidth=1.5*size;c.stroke();
   if(options.eye!==false){c.beginPath();c.arc(0,0,3*size,0,Math.PI*2);c.strokeStyle='#11171b';c.lineWidth=2.5*size;c.stroke();c.strokeStyle=steel;c.lineWidth=1.1*size;c.stroke();}
   c.restore();
 }

 function paintTreble(c,options={}){
   const scale=options.scale||1;c.save();c.scale(scale,scale);c.lineCap='round';c.lineJoin='round';
   const outline='#17212a',metal='#cbd5e1';
   function wire(draw){c.beginPath();draw();c.strokeStyle=outline;c.lineWidth=3.4;c.stroke();c.strokeStyle=metal;c.lineWidth=2.1;c.stroke();}
   wire(()=>{c.moveTo(0,0);c.lineTo(14,0);c.bezierCurveTo(21,0,22,-10,14,-10);c.lineTo(11,-8);});
   wire(()=>{c.moveTo(14,0);c.bezierCurveTo(21,0,22,10,14,10);c.lineTo(11,8);});
   wire(()=>{c.moveTo(13,0);c.bezierCurveTo(19,1,19,5,13,5);c.lineTo(11.5,3.8);});
   c.restore();
 }
 window.ModusCastArt=Object.freeze({version:'CP061-master-1',bait:Object.freeze({shrimp}),traceHook,paintHook,paintTreble});
})();
