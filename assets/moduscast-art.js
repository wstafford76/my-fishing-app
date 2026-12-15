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

 // Reuse the approved fish photographs in every relevant strike animation.
 const fish=Object.freeze({redfish:"data:image/webp;base64,UklGRooJAABXRUJQVlA4WAoAAAAQAAAAbQAATwAAQUxQSEoDAAABoEbb1iFJesm2bdu2bdu2bdu2bdvWTNu2VWb0HUR+8cUXL/5HxASQfXrGjyUbzXkEL2LZhqf/LwAt7SL3Cfz/pMMWvAN/QzesrB3kPAXffWwgwXMI9rSB5bCVWpqtJHwBW1kJ8V5W8jhVqKkZWG6hgn/f2bW8X+MMTlPi3IfBTdYp9AG6gX/Nr5FC3mwY3WiZtO8h+uPc+HRyyodzkfwGjP6YkU5CnAdgIsVfkPhlYAJDc8DFVsh9NSiBWIVwLgqESQJedYgmkOkRuNgOE29Wd+g4On8BFwXDzABOliCilNsh1xrbYXLYliyN34CPQuFmAQGQvt4KO2HhgxYoFG6lp+pF3QMrP1Ytae/7sI8cUz/B4io5K24PguXVSdDmMjhUJf3Il+BRjULLf4BLBaLXPhkOPs2rcROsmlVwN5g1J/GsIHD71ITo3d6B3wh5NW+AZVnZd4BVvxHz/cxIMvU3WL1VhCjrIj9Zro5vwOvCePT/LAt/S6lwFrx+bkm+My/8aSjL5gjwejIjCacz4BrjB179xkUlE13LwO0jJ5noWgZ2tWomJNgFhlfLS3AWHH9JIivBOfDcUlLC82D6kENKogvgOiSjjLQXwHdfCXlegfGbbkN534DXPz/EIvIZSf0WvPo3Tt73pgjmGJkLXp+XJyJvxZ1Bvp5HE0v7m5fzWUg/5+Q3emgoNhusbohLgvG7XNAAPGgilPEnJ9p0B4k7y6zfUTM6CW8Go36dyfwDEXx8rEAqltwdzkRgPlI032I/FiJyqUKUdVEoA6itDlGjYAb6qkSV31pvqVKU7Z3ljqlV9avlHrhV6hkB+YH3tvZqGiLy5/idICk/k6jjmqBBrvb66Ng6GdxEtEDkSyxPhhoTD7+PNBKRX5loSyDz27X57QrGIp/JvgicIN14hdcGi6GOKlHXwWjI460DSiZ1kHgvgWF6RJR3TbBQf1WcKavNvhXq49vZuY2zRSGJMW/6iCwkQJRndZjAMlX+787ZZc/bJxsHlEhC0mtH6r2KKURU6qDm45hDof/HiUrm7tdbR4bLHdB0XngVMz3LA532xojKHvj87v7JvQl4oUSnAIRml0GUIJaX+I23GbjpksO0YwEWkp06xze1FlZQOCAaBgAAcBsAnQEqbgBQAD7JUp1MJ6SiojQaLYjwGQlmDbAFiBJcB3bG4sIZhq4UhpmdAKf0Dbh80wI4yW3e7JTOFdE8r3tv271CumIuaX2vMtMqlVHhKhcBBJpyIZ5BDF81W9b0AhhX/1ytJ+dtrT5ZgNgY114sSeyZmVwcgRHqr1EaWIcOjNjkArq7EJA4p1ZyHhDqptrC5vs0asJ4EyPx2/kC/gpY4OOomGOXaICSEJKHaL3sFZ+RyVj3E0XWZ9HVJILAM9gVG1U5xHWQXWwwbzFCfMFTx7o61us18lZu6gwH/i3YVGgAAP77QAAwX5Iqpj9pbkb+iY9iXfATuxXwCGVvi7mJnb8C9sgqmuzycODItJMtm4o899PEQUlgkiGc9JHC3Os3PV4vNnNnUp9C4Zhpu1X+A1ieT2FUtX6z4v+SK0lREfufyr0eA0RWCJIa0oxBfjh6bK6DIAycCUb0y5l/xu/hvLBmVNr/SO90IBz4ICXeOxIxWk6zLeGQXj3roLA2BihY1g9f0TXOUQKGFQ7+J48JLPpsv3WDqbEXyE8ISt5702BvTDgeyQ/3Udt/681vbtlXO01hKEO2w+N9dBEQyC3qaHnV143dcfCG9YPHkvhHFQeWG6uakBcAw+ZeuywcB6aaKtJfXIh9Z4WUzpB9iHLvYO4S225kq5jrioumLCvMIiBP1L3kyTg2xjdi3P8aBSKN7RXfVS/+OTWBvRrNSBDxtLjjJ4iiTgva5iJZxnruJGr5p9rEwpwuMEwhF+nqj7ZdjAMXiZhUw9Uy7q2LKrGMJKemJ6tZfv0jYWOIj386s72R9tND24uMYYzarWEyC6daHIPYpspyG4tuMz2Ymx8SoPSt5yVbz2flMKSFne8K5hcIfZ2pWRT3tNr1DPTl1bv+fKFdaoeQ+s1f+69qAjOczwFTh/jLDarUf2ngeJcvCNWon7OSfVYhFtrgHqpzxPkA+dNmrE07hXCZt/nrxZYZXnPWZ0HIuZwotmTLOk1l0KyBGYH6fWC0IwGmL7wSUbdQbvMH2z+IQ4ZP9XSsKO7WVlkoKz3selxLqa/YAfExjJyGIOn/jBZME50erhr9yaeNNfWgyT8PhQ9sucejk2yFzSOz80cLSYox9+rm9lxRYUkNSL8F2yo9uKdY0Hs+/+92aMt4oEKljy6b1YANJyVhC3TZ/gJkQgRIGvdFEdv0r0aOGWaCAcZKUT0j5/110M2+1L8jAbtOZc6UzmFAFRgxK8ZwOuF+yBMKCN4qp0uK2vp1nbpKhfp4EDAqy+YPTeuEfLiYvzczc5+kAOQ++0CClSYqTBGWokjZ/GG+1lYLPMj8M1pz3ZI7rCqVWzRSth0C2fdJ6t4QbF3obVmxwkFaieZATAYP4BzhGcOqE+En7YK5ENFozf8KGp13/E9pUGT/X/MeF3Y7NzIqYHyNYoOPlOcJh6+Xsq1DWWviVLFy79WJLdjH6yQgF8PmuMC3oBhVeZcU3eYi5+hj0p7PRlVFYYkU8E2ilHJaIQPlz5xjBs6QBWRLYfqmHoRHyCw6AXaItPP8EAQLxmUE+ITKjOvpPPumpFfoE5Pclzw8yR3kS7xoguTFbNOEOLBujDwMMmUdSkoNAWkbhZknguXO0PQ6zOMvrsKwC5mfUithLIsSx7rIpvRkHiDGYkIikclWgbiPRdam0b32XufNhtVK+g0SZ/SfHBFejRyIv11O4wnArgwItDbc/sXv/++0ar+6BmVZkcoAXFvigcthqpBcp2vOlyJEp3+9cyck8ZoLs3DT4lImCVZ9kZzGDGtXL6pgph6yF42CGzf1trULbq03ol3RYhVPECsntZ0OflTjMYgXGnSjJ99Y1reEre/cuK9MT1b8dKn8v/ethv9epfNV1C6kBuqX5+DTmDvREs7N5YnLwgaPKADWZ7UrR35E+3YFyxuJwBemXd09SPiOYQ/fWYFfm6clJ9AunV2moeMkxy3GkCjSTMN7ft8jPNb6sTgIqEawdDss4+hExutA5pEzkHwAESYvIIN6aFG4aAkBYxKi9PSYtb4ucrhK2PMDmtrAlm65M9CtWVSh5VZkx19G7UH7j/2kIAAAAAA=",coastal:"data:image/webp;base64,UklGRuwGAABXRUJQVlA4WAoAAAAQAAAAiwAAMAAAQUxQSLECAAABkIVt2xk579q2bdW2bdu23dRuj2zb1qK2bTPdelDNV0Qz+yfHETEBYKJVxphrNaENbfsd0xEd1ga2i+n/3/O4DhWKqJ3PcpL6c5KtqgWdJZlbg1Us6BzJvlJctYLPk4K56SoVfJ4UveCmSmkXSOFFAmH1QtSkLE9Km9rbJ/bN/kSPGrHDVzh/BcG6VSpUqBDq6+trJ1buPSn/8aqeBNcn5C0v38QKdThuQ+ZJXvgnSf3E8/zVzMzMTRzHTc4li3zX2ylvpA3nFmdmv+L1xNiTlS3PqdY+A7H658YkC3EKFwjsdJmYnju3uI3ZrFLH3fq4Foie/pKY//NEc2+zRHQ7ZSQigs0hUsdHswoo5dNu90cSvIoiv1WC6McJrrSrLMcaK5+T+EUsJlW9v75lvJ2Yddk5t0jymaSv6kJEuiszqnkDSBtxhuTOmUGq/GoTt89A8qcb1UnpSR+1RK3hOg1RBcVOaoeqgNMYnYYAip7QEnBse1lDAE5tLprUr4oIYF9xr0lFPp1a1KJhtqxaEgBU2KNXhd9XZtQJAwCrmusM0iZJAxL75uhZ92BBGTtILLDaIGWGHACJfbP17Hq7oZEr5BZYpRebrgCAhN5ZOhb9ONwjEIrmn/XaLAAShlxhzSWuAJQPGf/6vxmKAfZVN3xkx+u5lexg3uCq3MFnU8wAIGbQZUZcC4RFegSaB7CvPHZ+5r33ea41GOrsW6IZtzbLYFH87UNTOld6KJTtwBLRBXKeVas2atLBzCe8ScTEC57fzjUu5usEAD0FfpUFg1N+yOgHQXffohXrV/i/qK+gNSS6P/hvKVhsvUfaeQchM/ckImM8k1Bb0q8ysEj3G/fWtACbHS9L2QwLDXQGs6uZxL5EWwrTR4pNgga02SZ030MLIOiqQANowxK3Ll68uNmeVQBWUDggFAQAAPAVAJ0BKowAMQA/CXSwUqumpCKoDCFwIQljAM7R54mA8QDalrqDc39F3vy3oiTJrVo95LxoJahXyNg7DGDxV4dYKtTL+6ntl89dbZbL8dJTYeGCn+pGkSlcaXY+nsx+ED3ygAhjH5cRPg4UrORISF3o8kjaqV4owzxpPTofFTYW9NR8NYfdMOH6WJxXPF5Lh4++M8eCR10C5sdLSPsEuvhUBo4npzmn8FpkGOBH6lJUGcSGoHuL6mAA/tN2wxnIdzD/4x9up0KcruIsqqooKN6jatGCGHlYwT1z7mRz9NKAz4AFmCMfG7KRJ+7thNCLvtUrV7fvzUoLoHW+eTOrePDsmyd9Gg1/n+Y7wHSDpSzLHKoHWEV40Pye4aUB36sH1mHNmesLIkBwmhmIQ580ylSrRWXskmVcQb/gTN3WMhRb7o8+CsHpWGWJTmTIPPChUlbo21JWKYyWrHl7SswCE8c0KuG4K4X4LGhscQdDUqXW2szuc1mBNb4RciN3RNHdbtbO3dK4nHpZ+yp3U6W3l25IhOUbEnGnx9iBYbyNTLPQOeXqyHsmDrPREi0oVqg1bC1Inxm4HBRiM1XcKp161N1gPsasOftb2BVsdOJVSFBn1rWHZOZo6GKpIISMofjs56BK1Gxu1/8XB3/SMqFREgGI3CEu042bsCJeF0dR+Y2paDSiidnIGM653saiUkj64LEogL+Z+7mYs5YRHcF6izjJb/hMCq4O54pqjelA2wOyl2yKDT4qMI/E5Os2qpcktNQCm6+RG7TeFJE5m+gFfcRoJwzMJloHK2B1Vvemd4lwEZYdRyDNG0gI6QqPOK8RY95XIJF+STmmgMQ5EhW6PVOxiVbNTX05e3COtFppSYB9fU1imWtq7RdtdeOyNnDKhxIdwqXjdxqC3jnSN4Z1/NJYv9OmYGyH6VR+tme+0cHXQNdz4jmX3M0YKnIzvyPlIDnFjGzaJhdTktOfciKt4MqxmLHirrplH1dDN+CYRbSzbYDQ1nQwNSpLpwx/+hfOkY5Uh7mRNlSZqmId8SJaER8bbkxgcikYHHpr2AaYR9X3SImad2SrTkQIPGFzzyqRw8flzkxSiaFyGtCNyS52RGYD95/wax9WOskucij8na6qr3CXQifFfmqDhQSqe65c0a7i8A1l6JP7P9bd/XIRF9XSHqz4juJfzwx77d4TPc8v88txDKGrD6D5vUftAwJfVcPEZph07i5Fn0yq2g2/NP/IEXzW1hkP5PhHV/IjtmOhs7DBKB7+Ze6Jp7k/bsho1HaR35jVVItZuoF2FXl3UkfPf8BREH/jx//6G3/9Cf//9BIc//YOIJmHlYSM/3RPodVKItWvnyj//4YHmncjFGjSx8imhw+wsDLelN39W2YtqaAAAA==",trout:new URL('fish/moduscast-speckled-trout-strike.webp',document.currentScript.src).href});
 const fishImages={};Object.keys(fish).forEach(key=>{const im=new Image();im.decoding='async';im.src=fish[key];fishImages[key]=im;});
 function drawStrikeFish(c,species,x,y,width,alpha=1,time=0){
   const im=fishImages[species];if(!im||!im.complete||!im.naturalWidth||alpha<=0)return false;
   const height=width*im.naturalHeight/im.naturalWidth;
   c.save();c.globalAlpha*=Math.max(0,Math.min(1,alpha));c.translate(x,y);
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
   // Fixed mouth/head, gently articulated tail; identical art in every guide.
   for(let i=0;i<im.naturalWidth;i++){
     const u=i/im.naturalWidth, wag=Math.sin(time*10-u*4)*u*u*u*height*.12;
     c.drawImage(im,i,0,1,im.naturalHeight,u*width,-height*.5+wag,width/im.naturalWidth+.3,height);
   }
   c.restore();return true;
 }

 function paintEWG(c,options={}){
   const s=options.scale||1;c.save();c.scale(s,s);c.lineCap='round';c.lineJoin='round';
   const gradient=c.createLinearGradient(5,-8,55,16);gradient.addColorStop(0,'#d6dee3');gradient.addColorStop(.4,'#414b53');gradient.addColorStop(.7,'#a8b5bf');gradient.addColorStop(1,'#303b45');
   c.beginPath();c.moveTo(3,0);c.lineTo(10,0);c.lineTo(15,11);c.quadraticCurveTo(38,13,52,8);c.quadraticCurveTo(60,4,57,-4);c.lineTo(48,-6);
   c.strokeStyle='#16212b';c.lineWidth=3.5;c.stroke();c.strokeStyle=gradient;c.lineWidth=2.1;c.stroke();
   c.beginPath();c.moveTo(48,-6);c.lineTo(52,-3);c.strokeStyle='#303b45';c.lineWidth=1.2;c.stroke();
   c.beginPath();c.arc(0,0,2.5,0,Math.PI*2);c.strokeStyle='#16212b';c.lineWidth=2.5;c.stroke();c.strokeStyle=gradient;c.lineWidth=1.1;c.stroke();
   c.restore();
 }
 window.ModusCastArt=Object.freeze({version:'CP061-master-1',bait:Object.freeze({shrimp}),traceHook,paintHook,paintTreble,paintEWG,fish,drawStrikeFish});
})();
