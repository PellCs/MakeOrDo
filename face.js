import {groups} from "./options.js";
const E=(x,y,rx,ry,fill,extra="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const P=(d,fill,extra="")=>`<path d="${d}" fill="${fill}" ${extra}/>`;
const line=(c,w)=>`stroke="${c}" stroke-width="${w}" stroke-linecap="round"`;
export function drawFace(s,bare){
 const val=(g,k)=>groups[g][k][1][s[k]];
 const skin=val("Your model","skin"),hc=val("Your model","hairColor"),[bw,h,jaw]=val("Your model","shape");
 const w=bw+ +s.full,hs=s.hair,eyeW=+s.eyeW,n=+s.nose,ls=+s.lipS;
 const head=`M150 ${190-h}C${150+w*1.3} ${190-h} ${150+w} 220 ${150+jaw} ${180+h*.8}Q150 ${200+h} ${150-jaw} ${180+h*.8}C${150-w} 220 ${150-w*1.3} ${190-h} 150 ${190-h}Z`;
 let g="";
 if(hs=="Long")g+=P(`M150 55C20 55 60 230 40 345H260C240 230 280 55 150 55Z`,hc);
 if(hs=="Bob")g+=P(`M150 58C30 58 55 200 52 275H248C245 200 270 58 150 58Z`,hc);
 if(hs=="Bun")g+=E(150,190-h-12,32,28,hc);
 g+=P(`M122 250H178V330Q230 340 250 380H50Q70 340 122 330Z`,skin);
 g+=E(150-w,190,13,22,skin)+E(150+w,190,13,22,skin)+P(head,skin);
 const fc=val("Makeup","found");
 if(fc&&!bare)g+=P(head,fc,`opacity="${s.cover/10}"`);
 const bc=val("Makeup","blush");
 if(bc&&!bare)for(const x of [105,195])g+=E(x,215,22,13,bc,'opacity=".35"');
 for(const x of [118,182]){
  g+=E(x,190,eyeW+2,11,"#6b3f55",`opacity="${s.bags/20*(bare?1:1-s.conceal/10)}"`);
  g+=E(x,178,eyeW,8,"#fff")+E(x,178,6,6,val("Your model","eye"))+E(x,178,2.5,2.5,"#111");
  const lw={Natural:1.5,Defined:3,Dramatic:4.5}[bare?"Natural":s.lash];
  g+=P(`M${x-eyeW} 178Q${x} 164 ${x+eyeW} 178`,"none",line("#221512",lw));
  if(!bare&&s.lash=="Dramatic")for(const d of [-10,0,10])g+=P(`M${x+d} 172l${d/4} -8`,"none",line("#221512",2));
  g+=P(`M${x-20} 160Q${x} 150 ${x+20} 160`,"none",line(s.hairColor=="White"?"#aaa":hc,4));
 }
 g+=P(`M150 180L140 ${180+n}Q150 ${188+n} 160 ${180+n}`,"none",line("rgba(60,25,15,.4)",2.5));
 const lc=(!bare&&val("Makeup","lip"))||"#a9655c";
 g+=P(`M122 250Q138 ${250-ls} 150 ${247-ls/2}Q162 ${250-ls} 178 250Q150 ${250+ls*2} 122 250Z`,lc)+P("M122 250Q150 254 178 250","none",line("rgba(40,0,10,.5)",1.5));
 if(hs!="None")g+=P(`M${150-w} 165C${150-w} ${150-h} ${150+w} ${150-h} ${150+w} 165Q${150+w*.5} ${205-h} 150 ${200-h}Q${150-w*.6} ${215-h} ${150-w} 165Z`,hc);
 const gl=s.glasses,st=`fill="none" ${line("#2b2b33",3)}`;
 if(gl!="None"){
  for(const x of [118,182]){
   if(gl=="Round")g+=`<circle cx="${x}" cy="179" r="25" ${st}/>`;
   if(gl=="Rectangle")g+=`<rect x="${x-26}" y="164" width="52" height="30" rx="5" ${st}/>`;
   if(gl=="Cat eye"){const d=x<150?-1:1;g+=`<path d="M${x-d*24} 168L${x+d*30} 160Q${x+d*26} 198 ${x} 196Q${x-d*26} 194 ${x-d*24} 168Z" ${st}/>`;}
  }
  g+=`<path d="M143 174Q150 168 157 174" ${st}/>`;
 }
 const pc=s.pierce;
 if(/ears/i.test(pc))g+=E(150-w-3,208,4,4,"#d4a017")+E(150+w+3,208,4,4,"#d4a017");
 if(/nose/i.test(pc))g+=E(159,180+n,3,3,"#d4a017");
 return g;
}
