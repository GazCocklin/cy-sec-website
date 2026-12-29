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
