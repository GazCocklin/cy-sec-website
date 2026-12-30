// Markup for the two photographic explainers (homepage and Consultancy), built as plain
// HTML strings so the same text is in the prerendered page and in the browser.
// Stage.jsx plays them by adding "on-N" classes; explainers.css does the rest.
// Ported 24 Dec 2026 from the mock-up Gaz approved ("homepage B" and "consultancy B").
//
// Every figure, finding, plan item and certificate below is made up for Tessel Group,
// the example company used on the GRC page, and each sheet says "Illustrative".
//
// Photographs are stock images from Unsplash (free licence), graded and cropped:
//   room.webp   boardroom, by Christina @ wocintechchat.com
//   b1.webp     meeting, by Amy Hirschi
//   b2.webp     wood desk with a paper sheet (its hand-drawn chart was removed)
//   b3.webp     white desk
//   t1.webp     hands at a desk; t2.webp training room; t3.webp laptop, with the
//               real Provant GRC screen (public/provant/grc/home.webp) set into it
const IMG = '/provant/explainers';
const TICK='M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z';
const tickSvg=(fill)=>`<svg viewBox="-2 -742 701 742" aria-hidden="true"><path fill="${fill}" d="${TICK}"/></svg>`;
// head positions in the boardroom photograph (stage coordinates), and which row the label sits in
const SEATS=[['Auditor','Evidence by the audit date',135,296,108,'g'],['The board','Are we secure?',605,300,186,'k'],['Regulator','DORA and NIS2',385,325,186,'k'],['Customers','Security questionnaire',510,330,108,'g'],['Insurer','Cyber cover renewal',780,338,108,'k'],['Procurement','Supplier assurance',890,333,186,'g',-33],['Exam board','Certified staff',955,320,108,'t'],['Your team','What do we fix first?',1090,292,186,'k']];

export function consultancyHtml() {
  const tk=tickSvg('#fff'),tkT=tickSvg('#35C3DE');
  const IC={mail:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',cal:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/></svg>',file:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',ai:'<svg viewBox="0 0 24 24" fill="none" stroke="#35C3DE" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>',inst:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16M6 20V10M10 20V10M14 20V10M18 20V10M3 10l9-6 9 6z"/></svg>'};
  const NT=[['mail','#0B1D3A','The board','Are we secure?'],['cal','#0891B2','Audit','An audit date is set.'],['file','#0E7490','Customer','A security questionnaire has arrived.'],['inst','#33425C','Regulation','DORA or NIS2 now applies to you.'],['ai','#0B1D3A','AI','Customers ask how you govern your use of AI.']];
  const MAT=[['Govern',46,78],['Identify',52,80],['Protect',54,84],['Detect',34,72],['Respond',42,80],['Recover',38,72]];
  const MAT2=[['Govern',70,78],['Identify',66,80],['Protect',72,84],['Detect',52,72],['Respond',64,80],['Recover',50,72]];
  const mat=(M)=>`<div class="mat">${M.map((m,i)=>`<span>${m[0]}</span><div class="tr"><i style="--w:${m[1]}%;--i:${i}"></i><s style="left:${m[2]}%"></s></div><em>${m[1]}</em>`).join('')}</div>`;
  const FIND=[['Finance tools can be opened with a password alone',92],['No rehearsed plan for a ransomware outage',84],['A key supplier has not been reviewed this year',66],['People who leave keep their access for too long',54],['Backups are taken but never test-restored',40]];
  const PLAN=[['Month 1','Plan agreed',['Second sign-in step on finance tools','Ransomware exercise booked']],['Month 2','Work under way',['Supplier review completed','Leaver process tightened']],['Month 3','Progress reported',['Backup restore tested','Report delivered to the board']]];
  let d='M-210,590 Q -60,556 90,590';for(let x=390;x<=3690;x+=300)d+=` T ${x},590`;
  const sh=(t)=>`<div class="sht-h"><div><b>${t}</b><span>Tessel Group. Illustrative.</span></div></div>`;
  const stamp=`<div class="stamp">${tickSvg('#0891B2')}Proved</div>`;
  const opt=(x,y,b,sp)=>`<div class="i-o" style="left:${x}px;top:${y}px"><i class="bx"></i><div><b>${b}</b><span>${sp}</span></div></div>`;
  return `<div class="world">
   <div class="stn xst1"><div class="plate kp1"><img src="${IMG}/b1.webp" alt="" decoding="async"></div>
     <div class="b1t"><div class="kk">01 Client</div><div class="shd">It starts with what you have to <em>prove.</em></div></div>
     ${NT.map((n,i)=>`<div class="nt nt${i+1}" style="top:${184+i*73}px"><i style="background:${n[1]}">${IC[n[0]]}</i><div><b>${n[2]}</b><span>${n[3]}</span></div><em>now</em></div>`).join('')}</div>
   <div class="stn xst2"><div class="plate kp2"><img src="${IMG}/b2.webp" alt="" decoding="async"><div class="ink">
       <div class="i-t" style="left:262px;top:108px"><b>Scope of work</b><span>Tessel Group. Illustrative example.</span></div>
       <div class="i-r" style="top:170px"></div>
       <div class="i-l" style="left:262px;top:197px">Work</div>${opt(352,190,'Assessment','Fixed scope. Shows where you stand.')}${opt(566,190,'Virtual CISO','Ongoing. Someone to run security.')}
       <div class="i-l" style="left:262px;top:279px">Level</div>${opt(352,272,'Lead','Typically two days a month')}${opt(566,272,'Embedded','Typically three to four days a month')}
       <div class="i-l" style="left:352px;top:352px">Days</div><div class="i-cal" style="left:408px;top:346px">${'<i></i>'.repeat(20)}</div>
       <div class="i-d" style="left:512px;top:347px"><b>Set to your organisation</b><span>Price on enquiry</span></div>
       <div class="i-ch" style="left:612px;top:404px"><div class="i-l" style="position:static;margin-bottom:8px">Assessment first: where you stand</div>${mat(MAT)}</div>
       <div class="hw w1" style="left:428px;top:160px;transform:rotate(-5deg)">first</div>
       <div class="hw w3" style="left:432px;top:428px;transform:rotate(-3deg)">to suit you</div>
       <div class="hw w4" style="left:486px;top:478px;transform:rotate(-6deg);font-size:32px">agreed</div>
       <svg class="pen" viewBox="0 0 1200 640">
         <path class="pm1" pathLength="1" d="M354,200 l6,8 l13,-19"/>
         <path class="pm1 b" pathLength="1" d="M570.9,229.6 L566.8,226.2 L564.6,222.6 L564.2,219.0 L565.2,215.4 L567.2,211.8 L569.7,208.4 L572.5,205.0 L575.6,201.5 L579.2,198.0 L583.8,194.5 L589.6,191.0 L597.2,187.7 L606.4,184.8 L617.3,182.3 L629.3,180.4 L642.0,179.1 L655.0,178.2 L668.0,177.8 L680.7,177.7 L693.3,177.8 L705.6,178.2 L717.7,178.8 L729.5,179.8 L740.7,181.2 L751.1,183.0 L760.6,185.1 L769.0,187.6 L776.5,190.3 L783.1,193.2 L789.1,196.3 L794.6,199.4 L799.4,202.8 L803.1,206.3 L805.5,210.1 L805.8,214.0 L803.9,217.9 L799.5,221.7 L793.0,225.3 L784.6,228.5 L775.0,231.4 L764.8,233.9 L754.4,236.2 L743.9,238.4 L733.3,240.5 L722.4,242.5 L711.0,244.3 L698.9,245.9 L686.3,247.1 L673.2,247.7 L660.0,247.9 L647.0,247.4 L634.4,246.5 L622.4,245.2 L611.0,243.6 L600.1,241.6 L589.9,239.4 L580.7,236.8 L572.7,233.9 L566.3,230.6 L561.9,227.1 L559.4,223.4 L558.8,219.6 L559.8,215.8 L561.8,212.1"/>
         <path class="pm2" pathLength="1" d="M344.1,315.4 L340.0,311.8 L337.8,308.0 L337.3,304.0 L338.1,300.1 L339.9,296.2 L342.2,292.4 L344.8,288.6 L347.6,284.8 L350.9,281.0 L355.1,277.0 L360.6,273.1 L367.6,269.4 L376.3,266.0 L386.5,263.1 L397.8,260.7 L409.9,259.0 L422.2,257.8 L434.5,257.0 L446.6,256.6 L458.5,256.5 L470.2,256.7 L481.7,257.1 L492.9,257.9 L503.6,259.2 L513.6,260.9 L522.6,263.1 L530.7,265.6 L537.9,268.4 L544.2,271.4 L550.1,274.6 L555.3,277.9 L560.0,281.5 L563.7,285.2 L566.0,289.3 L566.5,293.5 L564.8,297.8 L560.8,302.0 L554.6,306.0 L546.8,309.7 L537.8,313.1 L528.2,316.0 L518.4,318.8 L508.5,321.4 L498.5,323.9 L488.2,326.3 L477.5,328.5 L466.1,330.5 L454.1,332.0 L441.7,333.0 L429.2,333.4 L416.8,333.3 L404.9,332.5 L393.4,331.4 L382.5,329.8 L372.1,327.9 L362.4,325.7 L353.6,323.1 L345.9,320.1 L339.7,316.7 L335.4,312.9 L332.9,308.9 L332.2,304.8 L333.0,300.7 L334.8,296.6"/>
         <path class="pm3" pathLength="1" d="M427,365 l12,12 M431,362 l9,9 M426,372 l7,7"/>
         <path class="pm3 b" pathLength="1" d="M463,383 l12,12 M467,380 l9,9 M462,390 l7,7"/>
         <path class="pm3 c" pathLength="1" d="M512,392 c30,5 70,-4 104,2"/>
         <path class="pm4" pathLength="1" d="M484,514 c26,-10 44,6 66,-4 c16,-7 30,2 44,-3"/>
       </svg></div></div>
     <div class="b2t"><div class="kk">02 Scoping</div><div class="shd">Scoped to <em>you.</em></div></div></div>
   <div class="stn xst3"><div class="plate kp3"><img src="${IMG}/b3.webp" alt="" decoding="async">
     <div class="sht h1s" style="left:40px;--r:-2.6deg">${sh('Findings ranked')}
       <div class="gx-top"><div class="mx">${[.06,.1,.16,.24,.05,.08,.13,.2,.04,.06,.1,.15,.03,.05,.07,.1].map(o=>`<i style="--o:${o}"></i>`).join('')}${[[97,12],[69,12],[69,38],[41,38],[41,64]].map((q,i)=>`<b style="left:${q[0]}px;top:${q[1]}px;--i:${i}">${i+1}</b>`).join('')}</div>
         <div class="gx-n"><b>5</b><span>findings, ranked</span><em>2 to fix first</em></div></div>
       ${['Finance tools open with a password alone','No rehearsed plan for ransomware','AI tools in use, no policy or register','A key supplier not reviewed this year','Backups never test-restored'].map((f,i)=>`<div class="fl1${i<2?' hot':''}" style="--i:${i}"><i>${i+1}</i>${f}</div>`).join('')}${stamp}</div>
     <div class="sht h2s" style="left:350px;--r:1.4deg">${sh('Prioritised plan')}
       <div class="gn"><div class="gn-h"><span></span><div><b>Month 1<small>Plan agreed</small></b><b>Month 2<small>Work under way</small></b><b>Month 3<small>Progress reported</small></b></div></div>
       ${[['Second sign-in step',2,30,''],['Ransomware exercise',10,28,'t'],['Supplier review',36,28,''],['AI policy and register',42,30,'t'],['Leaver process',52,26,''],['Backup restore test',70,22,'t']].map((g,i)=>`<div class="gn-r"><span>${g[0]}</span><div class="tk2"><s class="${g[3]}" style="left:${g[1]}%;width:${g[2]}%;--i:${i}"></s></div></div>`).join('')}
       <div class="gn-r"><span>Report to the board</span><div class="tk2"><u style="left:95%"></u></div></div></div>${stamp}</div>
     <div class="sht h3s" style="left:660px;--r:-1.6deg">${sh('Progress reported')}
       <div class="rg"><svg viewBox="0 0 70 70"><circle class="bg" cx="35" cy="35" r="29"/><circle class="fg" cx="35" cy="35" r="29" pathLength="1"/></svg><div><b>2 of 5 closed</b><span>The other three each have an owner and a date.</span></div></div>
       <div class="db-h">Where we stand: baseline to now</div>
       ${MAT.map((m,i)=>`<div class="db"><span>${m[0]}</span><div class="ln2"><s style="left:${m[1]}%;width:${MAT2[i][1]-m[1]}%;--i:${i}"></s><u style="left:${m[2]}%"></u><i style="left:${m[1]}%"></i><b style="left:${MAT2[i][1]}%;--i:${i}"></b></div></div>`).join('')}
       <div class="db-k"><span><i style="box-shadow:inset 0 0 0 2px #0B1D3A"></i>Baseline</span><span><i style="background:#0B1D3A"></i>Now</span><span><i style="width:2px;border-radius:0;background:#8FA1BD"></i>Target</span></div>${stamp}</div></div>
     <div class="b3t"><div class="kk">03 Delivery</div><div class="shd">Proof that it <em>works.</em></div></div></div>
   <svg class="road" viewBox="0 0 3600 640" fill="none"><path d="${d}" stroke="#35C3DE" stroke-width="3" stroke-linecap="round"/></svg>
   ${[['l1','7.7%','38.5%'],['l2','38.5%','69.2%'],['l3','7.7%','92.3%']].map(L=>[0,1,2].map(i=>`<i class="rk ${L[0]}" style="offset-path:path('${d}');--a:${L[1]};--b:${L[2]};--i:${i}"></i>`).join('')).join('')}
   <div class="rn rn1" style="left:90px"><i>1</i><span>Client</span></div><div class="rn rn2" style="left:1290px"><i>2</i><span>Scoping</span></div><div class="rn rn3" style="left:2490px"><i>3</i><span>Delivery</span></div>
   <div class="rpf">${tickSvg('#0B1D3A')}Proof you can show</div>
  </div>
  <div class="fh">Someone to run security. <em>Proof that it works.</em></div>
  <div class="fl3"><div style="--i:0"><b><i>1</i>Client</b><span>It starts with what you have to prove.</span></div><div style="--i:1"><b><i>2</i>Scoping</b><span>The work, the level and the days, set to your organisation.</span></div><div style="--i:2"><b><i>3</i>Delivery</b><span>Findings ranked, a prioritised plan, progress reported to your board.</span></div></div>`;
}

export function homeHtml() {
  const tk=tickSvg('#fff'),tkN=tickSvg('#0B1D3A');
  let room=`<img src="${IMG}/room.webp" alt="" decoding="async"><div class="hg"></div><div class="hd"></div>`;
  SEATS.forEach((s,i)=>{const n=i+1,top=s[4],x=s[2]+(s[6]||0);
    room+=`<div class="pstem s${n}" style="left:${s[2]}px;top:${top+52}px;height:${s[3]-top-52-8}px"></div><div class="ptag p${n}" style="left:${x}px;top:${top}px;--i:${i};--tx:${600-x}px;--ty:${330-top}px"><b>${s[0]}</b><span>${s[1]}</span></div><div class="hdone" style="left:${s[2]}px;top:${s[3]-22}px;--i:${i}">${tk}</div>`});
  const PAN=[['t1','Consultancy','vCISO and assessments',['Virtual CISO','Assessments','DORA and NIS2 readiness','AI governance and risk'],['The board','Regulator','Insurer','Your team']],['t2','Training','Programmes and exam practice',['Curriculum design','Course build','Courses taught','Exam practice'],['Exam board']],['t3','GRC','Risk and compliance',['Assessment and frameworks','Risks and actions','Customer questionnaires'],['Auditor','Customers','Procurement']]];
  const MAT=[['Govern',46,78],['Identify',52,80],['Protect',54,84],['Detect',34,72],['Respond',42,80],['Recover',38,72]],NOW=[70,66,72,52,64,50];
  const ribbon='<svg viewBox="0 0 30 38" aria-hidden="true"><path d="M9 20l-4 16 10-5 10 5-4-16z" fill="#0891B2"/><circle cx="15" cy="14" r="13" fill="#0B1D3A"/><circle cx="15" cy="14" r="8" fill="#35C3DE"/></svg>';
  const CERT=[['CompTIA A+','Service desk'],['CompTIA Network+','Network engineer'],['CompTIA Security+','Systems engineer'],['CompTIA Security+','Developer'],['CompTIA CySA+','Security analyst'],['ISACA CISM','Security manager']];
  const sh=(t)=>`<div class="sht-h"><div><b>${t}</b><span>Tessel Group. Illustrative.</span></div></div>`;
  const stamp=`<div class="stamp">${tickSvg('#0891B2')}Proved</div>`;
  const POSE=[['-78px','206px','74deg','-16deg','.3'],['34px','262px','74deg','5deg','.3'],['150px','214px','74deg','13deg','.3']];
  const pose=(i)=>`--dx:${POSE[i][0]};--dy:${POSE[i][1]};--rx:${POSE[i][2]};--rz:${POSE[i][3]};--sc:${POSE[i][4]}`;
  return `<div class="hroom">${room}</div>
   <div class="hh hh1">Everyone wants <em>proof.</em></div><div class="hh hh1b">From every <em>direction.</em></div><div class="hh hh2">Provant steps <em>in.</em></div><div class="hh hh3">Security you can <em>prove.</em></div>
   <div class="hfoot">Consultancy, training and tooling from one UK firm.</div>
   ${[['Audit ready',522,446,62],['A board report',634,504,60],['A certified team',752,446,70]].map((t,i)=>`<div class="ptg" style="left:${t[1]}px;top:${t[2]}px;--h:${t[3]}px;--i:${i}"><u>${tk}</u>${t[0]}</div>`).join('')}
   <div class="tri">${PAN.map((p,i)=>`<div class="pan pn${i+1}" style="--i:${i}"><img src="${IMG}/${p[0]}.webp" alt="" decoding="async"><div class="dm"></div><div class="sw"><i></i></div>
     <div class="pc"><b>${p[1]}</b><span>${p[2]}</span><ul>${p[3].map(x=>`<li><u>${tk}</u>${x}</li>`).join('')}</ul><div class="an">${p[4].map(x=>`<span>${tkN}${x}</span>`).join('')}</div></div></div>`).join('')}</div>
   <div class="fd fdA up gone" style="${pose(0)}">${sh('Audit evidence pack')}
     <div class="rg"><svg viewBox="0 0 70 70"><circle class="bg" cx="35" cy="35" r="29"/><circle class="fg full" cx="35" cy="35" r="29" pathLength="1"/></svg><div><b>12 of 12 evidenced</b><span>Every control the auditor will ask about.</span></div></div>
     <div class="db-h">Evidence on file, by area</div>
     ${['Access control','Supplier assurance','Incident response','Backup and recovery','Staff awareness','Risk management'].map((e,i)=>`<div class="ar"><span>${e}</span><div class="sg"><i style="--i:${i*2}"></i><i style="--i:${i*2+1}"></i></div><em>2/2</em></div>`).join('')}
     <div class="db-h">Ready ahead of the date</div>
     <div class="tl"><s></s><u style="left:72%">${tkN}</u><b></b><span style="left:72%;transform:translateX(-50%)">Evidence ready</span><span style="right:0">Audit date</span><span style="left:0">Today</span></div>${stamp}</div>
   <div class="fd fdB up gone" style="${pose(1)}">${sh('Security report to the board')}
     <div class="rg"><svg viewBox="0 0 70 70"><circle class="bg" cx="35" cy="35" r="29"/><circle class="fg" cx="35" cy="35" r="29" pathLength="1"/></svg><div><b>2 of 3 top risks closed</b><span>Told in plain language, with an owner and a date.</span></div></div>
     <div class="db-h">Maturity against target, last four quarters</div>
     <svg class="lc" viewBox="0 0 340 108"><path class="g" d="M26 14H336M26 40H336M26 66H336M26 92H336"/><path class="t" d="M26 24H336"/><text x="336" y="19" text-anchor="end">Target</text>
       <path class="a" d="M40 80 L130 66 L220 48 L310 32 L310 92 L40 92Z"/><path class="l" pathLength="1" d="M40 80 L130 66 L220 48 L310 32"/>
       ${[[40,80,'Q4'],[130,66,'Q1'],[220,48,'Q2'],[310,32,'Q3']].map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="5" style="--i:${i}"/><text x="${q[0]}" y="105" text-anchor="middle">${q[2]}</text>`).join('')}</svg>
     <div class="db-h">Top risks</div>
     <div class="rk3"><div class="mx">${[.06,.1,.16,.24,.05,.08,.13,.2,.04,.06,.1,.15,.03,.05,.07,.1].map(o=>`<i style="--o:${o}"></i>`).join('')}${[[83,9],[59,9],[59,29]].map((q,i)=>`<b style="left:${q[0]}px;top:${q[1]}px;--i:${i}">${i+1}</b>`).join('')}</div>
       <div>${[['Password-only sign-in','Closed','d'],['No ransomware plan','Closed','d'],['Supplier review due','In hand','p']].map((f,i)=>`<div class="fl1" style="--i:${i}"><i>${i+1}</i>${f[0]}<span class="pill ${f[2]}">${f[1]}</span></div>`).join('')}</div></div>${stamp}</div>
   <div class="fd fdC up gone" style="${pose(2)}">${sh('Team certification record')}<div class="gx-n"><b>6 of 6</b><span>passed, not just trained</span></div>
     <div class="sl6">${Array.from({length:6},(_,i)=>ribbon.replace('<svg','<svg style="--i:'+i+'"')).join('')}</div>
     <div class="gn"><div class="gn-h"><span></span><div><b>Month 1</b><b>Month 2</b><b>Month 3</b></div></div>
     ${[['CompTIA A+',2,26,34],['CompTIA Network+',6,30,42],['CompTIA Security+',14,34,54],['CompTIA Security+',30,34,70],['CompTIA CySA+',40,38,84],['ISACA CISM',52,38,95]].map((g,i)=>`<div class="gn-r"><span>${g[0]}</span><div class="tk2"><s class="${i%2?'t':''}" style="left:${g[1]}%;width:${g[2]}%;--i:${i}"></s><u style="left:${g[3]}%;--i:${i}"></u></div></div>`).join('')}</div>
     <div class="gk"><span><i></i>Course</span><span><u></u>Exam passed</span></div>${stamp}</div>`;
}

// The AI governance film (/consultancy/ai), on the same stage as the Consultancy one but with four
// stations: Assess, Map, Implement, Govern. Built 30 Dec 2026 from the mock-up Gaz approved in the
// Growth chat. Implement reuses the Consultancy proof sheets; Assess is an inventory wall, Map is drawn
// in the control room's map style, Govern is a register filled quarter by quarter.
// Every use, tool, owner and figure is made up for Tessel Group and marked "Illustrative". The five tool
// names and marks in the Map station (Ashcombe, Brackenly, Thornwick, Pellow, Orrin) are invented working
// names: each needs Gaz's trade mark check before the page is public, as the lab vendors did.
// The tool marks, lines and badges keep to the Provant palette (navy, slate, teal): Gaz found the
// five separate tool colours generic (30 Dec 2026). Tools are told apart by mark and letter.
export function aiHtml() {
  const IMGS={b1:`${IMG}/b1.webp`,b3:`${IMG}/b3.webp`,room:`${IMG}/room.webp`};
  const CTRL=[['Ownership',10,90,100],['Approval',6,86,100],['Data access',30,80,90],['Monitoring',14,60,80],['Staff guidance',20,76,90],['Supplier terms',24,56,80]];
  let d='M-210,590 Q -60,556 90,590';for(let x=390;x<=4890;x+=300)d+=` T ${x},590`;
  const sh=(t)=>`<div class="sht-h"><div><b>${t}</b><span>Tessel Group. Illustrative.</span></div></div>`;
  const stamp=`<div class="stamp">${tickSvg('#0891B2')}Proved</div>`;
  const legs=[['l1','5.9%','29.4%'],['l2','29.4%','52.9%'],['l4','52.9%','76.5%'],['l5','5.9%','94.1%']];

  // ---- Assess: the inventory wall ----
  const TEAMS=[['Sales',[['CRM email drafting',1],['Call notes summariser',0]]],['Support',[['Reply suggestions',1],['Website chat assistant',0]]],['Finance',[['Invoice reading workflow',0],['Forecast copilot',0]]],['Engineering',[['Code assistant',1],['Test generator',1],['Log triage agent',0]]],['People',[['Policy Q&amp;A bot',0],['CV screening',0]]],['Company-wide',[['Office suite copilot',1]]]];
  let ti=0;
  const wall=TEAMS.map(([t,us])=>`<div class="asp-r"><span>${t}</span><div>${us.map(([n,k])=>{const i=ti++;return `<i class="${k?'k':'n'} g${1+Math.floor(i/3)}" style="--i:${i%3}">${k?tickSvg('#35C3DE'):''}${n}</i>`;}).join('')}</div></div>`).join('');
  const assess=`<div class="asp"><div class="asp-in"><div class="asp-top"><div class="asp-n"><b class="c0">0</b><b class="c1">3</b><b class="c2">6</b><b class="c3">9</b><b class="c4">12</b></div><div class="asp-t"><b>AI uses found</b><span>Every team asked. Every tool checked.</span><em>7 were on nobody's list</em></div></div>${wall}<div class="asp-k"><span><i class="k"></i>Already on a list</span><span><i class="n"></i>Found by the review</span><span>Tessel Group. Illustrative.</span></div></div></div>`;
  // ---- Map: the control room's map, drawn for one firm. Tool names and marks are invented. ----
  const TOOLS=[['Ashcombe Copilot','Office suite. All staff','#0B1D3A','M5 19L12 5l7 14M8 14h8',1],['Brackenly Chat','Website. Answers the public','#0B1D3A','M5 6h14v9H10l-5 4z',1],['Thornwick Screen','People. Sorts applications','#0B1D3A','M6 7h12M6 12h8M6 17h4',1],['Pellow Reader','Finance. Reads invoices','#0B1D3A','M7 4h7l4 4v12H7zM10 12h5M10 16h5',0],['Orrin Code','Engineering. Suggests code','#0B1D3A','M9 8l-4 4 4 4M15 8l4 4-4 4',0]];
  const DATA=[['Mail and shared drives','Everything staff can open','M3 6h18v12H3zM3 7l9 6 9-6',[0]],['Customer records','Names, orders and contacts','M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 21c0-4 3.5-6 7.5-6s7.5 2 7.5 6',[0,1]],['Staff records','Applications and HR files','M3 5h18v14H3zM7 10h4M7 14h6M16 9v6',[0,2]],['Finance ledger','Invoices and payments','M5 20V10M12 20V4M19 20v-7',[0,3]],['Source code','The repositories','M9 8l-4 4 4 4M15 8l4 4-4 4',[0,4]]];
  const ACTS=[['Sends email','In a person\'s name','M4 12l16-7-6 16-3-7z',1],['Replies to customers','Live, on the public site','M5 6h14v9H10l-5 4z',1],['Ranks applicants','A decision about a person','M5 7h14M5 12h10M5 17h6',1],['Posts to the ledger','Creates payment entries','M12 5v14M5 12h14',0],['Proposes changes','A person merges them','M7 5v14M7 14c0-4 10-2 10-6M17 5v3',0]];
  const ry=(i)=>150+i*76, yc=(i)=>ry(i)+31;
  const box=(x,y)=>`<rect class="box" x="${x}" y="${y}" width="290" height="62" rx="6" fill="#FFFFFF" stroke="#0B1D3A" stroke-width="1.5"/>`;
  const txt=(x,y,t,s)=>`<text class="mt" x="${x+62}" y="${y+27}">${t}</text><text class="ms" x="${x+62}" y="${y+46}">${s}</text>`;
  const glyph=(x,y,dd,col)=>`<path d="${dd}" transform="translate(${x+19} ${y+19})" fill="none" stroke="${col}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`;
  const chip=(x,y,w,t,cls)=>`<g class="chip"><rect x="${x+290-12-w}" y="${y-11}" width="${w}" height="22" rx="4" fill="${cls}"/><text class="mp" x="${x+290-12-w/2}" y="${y+4}" text-anchor="middle">${t}</text></g>`;
  const unode=(u,i)=>{const x=60,y=ry(i);return `<g class="nd u${u[4]?' hi':''}" style="--i:${i}">${box(x,y)}<rect x="${x+11}" y="${y+11}" width="40" height="40" rx="8" fill="${u[2]}"/>${glyph(x,y,u[3],'#FFFFFF')}${txt(x,y,u[0],u[1])}${u[4]?chip(x,y,46,'High','#0B1D3A'):''}</g>`;};
  const dnode=(u,i)=>{const x=455,y=ry(i);return `<g class="nd d" style="--i:${i}">${box(x,y)}<rect x="${x+11}" y="${y+11}" width="40" height="40" rx="6" fill="#F1F5F9" stroke="#C5D0DE"/>${glyph(x,y,u[2],'#0B1D3A')}${txt(x,y,u[0],u[1])}${u[3].map((t,k)=>`<g class="bdg" style="--i:${i+k}"><rect x="${x+290-12-20-(u[3].length-1-k)*24}" y="${y+33}" width="20" height="20" rx="5" fill="${TOOLS[t][2]}" stroke="#FFFFFF" stroke-width="1.5"/><text class="amb" x="${x+290-12-10-(u[3].length-1-k)*24}" y="${y+47}" text-anchor="middle">${TOOLS[t][0][0]}</text></g>`).join('')}</g>`;};
  const anode=(u,i)=>{const x=850,y=ry(i);return `<g class="nd a" style="--i:${i}">${box(x,y)}<rect x="${x+11}" y="${y+11}" width="40" height="40" rx="6" fill="#F1F5F9" stroke="#C5D0DE"/>${glyph(x,y,u[2],TOOLS[i][2])}${txt(x,y,u[0],u[1])}${u[3]?chip(x,y,92,'No approval','#0E7490'):''}</g>`;};
  const line=(dd,cls,i,sx,sy,t)=>`<path class="ln ${cls}" style="--i:${i}" d="${dd}" pathLength="1"/><g class="hd2 h${cls.replace(/\D/g,'')}" style="--i:${i}"><path d="${dd}" fill="none" stroke="none" marker-end="url(#aarr${t})"/><circle cx="${sx}" cy="${sy}" r="4.5" fill="${TOOLS[t][2]}"/></g>`;
  let lines='',dots='';
  const fanP=(j)=>j===0?`M350 ${yc(0)} H453`:`M350 ${yc(0)} C 412 ${yc(0)} 392 ${yc(j)} 453 ${yc(j)}`;
  for(let i=0;i<5;i++)lines+=line(`M350 ${yc(i)} H453`,'l7',i,350,yc(i),i);
  for(let j=1;j<5;j++)lines+=line(fanP(j),'l7 fan',4+j,350,yc(0),0);
  for(let i=0;i<5;i++)lines+=line(`M745 ${yc(i)} H848`,'l8',i,745,yc(i),i);
  for(let j=0;j<5;j++)dots+=`<i class="ad" style="offset-path:path('${fanP(j)}');--i:${j}"></i>`;
  const map=`<svg class="am" viewBox="0 0 1200 640" aria-hidden="true"><defs>${TOOLS.map((t,k)=>`<marker id="aarr${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#33425C" stroke-width="1.8"/></marker>`).join('')}<pattern id="atf" width="34" height="34" patternUnits="userSpaceOnUse"><path d="${TICK}" transform="translate(11 22) scale(0.016)" fill="#E2E9F1"/></pattern></defs><rect x="0" y="0" width="1200" height="640" fill="url(#atf)"/>
<text class="mh" x="60" y="134">AI in use</text><text class="mh" x="455" y="134">What it reads</text><text class="mh" x="850" y="134">What it can do</text>
${lines}
${TOOLS.map(unode).join('')}${DATA.map(dnode).join('')}${ACTS.map(anode).join('')}
<text class="ms nt9" x="366" y="${yc(4)+52}">One tool reads all five.</text></svg>
<div class="amdots">${dots}</div>
<div class="amfig"><b>3</b><span>high risk</span></div>`;
  // ---- Govern: the register, quarter by quarter ----
  const tkd=tickSvg('#0891B2');
  const REG=[['Office suite copilot','Operations director'],['Website chat assistant','Head of support'],['Invoice reading workflow','Finance director'],['Log triage agent','Chief technology officer'],['CRM email drafting','Sales director']];
  const q=(n,i)=>`<u class="q${n}" style="--i:${i}">${tkd}</u>`;
  const govern=`<div class="gvp"><div class="gvp-in">${sh('AI register')}
<div class="gv-r gv-h"><span>Use</span><span>Owner</span><b>Q1</b><b>Q2</b><b>Q3</b><b>Q4<small>next</small></b></div>
${REG.map((r,i)=>`<div class="gv-r"><span>${r[0]}</span><em>${r[1]}</em>${q(1,i)}${q(2,i)}${q(3,i)}<u></u></div>`).join('')}
<div class="gv-r gv-stop"><span>CV screening</span><em>People lead</em><u><s>Stopped</s></u><u></u><u></u><u></u></div>
<div class="gv-r gv-new"><span>Contract review assistant</span><em>Sales director</em><u></u><u><s class="nw">New</s></u>${q(3,6)}<u></u></div>
<div class="gv-r gv-b"><span>Board report</span><em>Register attached</em><u class="q1"><i></i></u><u class="q2"><i></i></u><u class="q3"><i></i></u><u></u></div>
${stamp}</div></div>`;
  return `<div class="world">
<div class="stn xst1"><div class="plate kp1"><img src="${IMGS.b1}" alt="" decoding="async"></div>
<div class="b1t"><div class="kk">01 Assess</div><div class="shd">Find every use of AI, listed <em>or not.</em></div></div>
${assess}</div>
<div class="stn xst2">${map}
<div class="b2t"><div class="kk">02 Map</div><div class="shd">What each one can <em>reach.</em></div></div></div>
<div class="stn xst3"><div class="plate kp3"><img src="${IMGS.b3}" alt="" decoding="async">
<div class="sht h1s" style="left:40px;--r:-2.6deg">${sh('Every use decided')}
<div class="gx-top"><div class="mx">${[.06,.1,.16,.24,.05,.08,.13,.2,.04,.06,.1,.15,.03,.05,.07,.1].map(o=>`<i style="--o:${o}"></i>`).join('')}${[[97,12],[69,12],[69,38],[41,38],[41,64]].map((q,i)=>`<b style="left:${q[0]}px;top:${q[1]}px;--i:${i}">${i+1}</b>`).join('')}</div>
<div class="gx-n"><b>12</b><span>uses, each with a decision</span><em>1 stopped</em></div></div>
${['Office copilot: limited','CV screening: stopped','Website chat: approved','Forecast copilot: limited','Invoice reading: approved'].map((f,i)=>`<div class="fl1${i<2?' hot':''}" style="--i:${i}"><i>${i+1}</i>${f}</div>`).join('')}${stamp}</div>
<div class="sht h2s" style="left:350px;--r:1.4deg">${sh('Controls put in')}
<div class="gn"><div class="gn-h"><span></span><div><b>Month 1<small>Owners named</small></b><b>Month 2<small>Gates switched on</small></b><b>Month 3<small>Register live</small></b></div></div>
${[['AI policy',2,26,''],['Owners named',8,24,'t'],['Intake form',30,26,''],['Approval gate',38,30,'t'],['Access cut back',52,26,''],['Staff briefed',68,24,'t']].map((g,i)=>`<div class="gn-r"><span>${g[0]}</span><div class="tk2"><s class="${g[3]}" style="left:${g[1]}%;width:${g[2]}%;--i:${i}"></s></div></div>`).join('')}
<div class="gn-r"><span>Register live</span><div class="tk2"><u style="left:95%"></u></div></div></div>${stamp}</div>
<div class="sht h3s" style="left:660px;--r:-1.6deg">${sh('AI register')}
<div class="rg"><svg viewBox="0 0 70 70"><circle class="bg" cx="35" cy="35" r="29"/><circle class="fg" cx="35" cy="35" r="29" pathLength="1"/></svg><div><b>11 of 12 in use</b><span>Each has an owner and a review date.</span></div></div>
<div class="db-h">Control: before and now</div>
${CTRL.map((m,i)=>`<div class="db"><span>${m[0]}</span><div class="ln2"><s style="left:${m[1]}%;width:${m[2]-m[1]}%;--i:${i}"></s><u style="left:${m[3]}%"></u><i style="left:${m[1]}%"></i><b style="left:${m[2]}%;--i:${i}"></b></div></div>`).join('')}
<div class="db-k"><span><i style="box-shadow:inset 0 0 0 2px #0B1D3A"></i>Before</span><span><i style="background:#0B1D3A"></i>Now</span><span><i style="width:2px;border-radius:0;background:#8FA1BD"></i>Target</span></div>${stamp}</div></div>
<div class="b3t"><div class="kk">03 Implement</div><div class="shd">An owner, a decision <em>and a gate.</em></div></div></div>
<div class="stn xst4"><div class="plate kp4"><img src="${IMGS.room}" alt="" decoding="async"></div>
<div class="b1t"><div class="kk">04 Govern</div><div class="shd">It stays under <em>control.</em></div></div>
${govern}</div>
<svg class="road" viewBox="0 0 4800 640" fill="none"><path d="${d}" stroke="#35C3DE" stroke-width="3" stroke-linecap="round"/></svg>
${legs.map(L=>[0,1,2].map(i=>`<i class="rk ${L[0]}" style="offset-path:path('${d}');--a:${L[1]};--b:${L[2]};--i:${i}"></i>`).join('')).join('')}
<div class="rn rn1" style="left:90px"><i>1</i><span>Assess</span></div><div class="rn rn2" style="left:1290px"><i>2</i><span>Map</span></div><div class="rn rn3" style="left:2490px"><i>3</i><span>Implement</span></div><div class="rn rn4" style="left:3690px"><i>4</i><span>Govern</span></div>
<div class="arpf">${tickSvg('#0B1D3A')}Proof you can show</div>
</div>
<div class="afh">AI at work. <em>Proof it is under control.</em></div>
<div class="afl"><div style="--i:0"><b><i>1</i>Assess</b><span>Find every use of AI, listed or not.</span></div><div style="--i:1"><b><i>2</i>Map</b><span>What each one can read and do, rated.</span></div><div style="--i:2"><b><i>3</i>Implement</b><span>An owner, a decision and a gate for each.</span></div><div style="--i:3"><b><i>4</i>Govern</b><span>A register kept current. New uses through intake.</span></div></div>`;
}
