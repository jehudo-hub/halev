// כל הכללים של "הלב והדופק". בלי מסך ובלי שמירה, כדי שאפשר יהיה לבדוק אותם לבד.
// משמרת = [יום מאז 1.1.2025, שעת התחלה בחצאי שעה, אורך בחצאי שעה, סימונים: 1 נהיגה, 2 אט"ן, 4 אבטחה]
// לילה רשום על היום שבו הוא מתחיל.
(function(root){
const ID=typeof module!='undefined'?require('./ideas.js'):root.LevIdeas;
const D0=Date.UTC(2025,0,1),DAY=864e5;
const num=d=>Math.round((Date.parse(d+'T00:00Z')-D0)/DAY),date=n=>new Date(D0+n*DAY),iso=n=>date(n).toISOString().slice(0,10);
const fd=n=>{const d=date(n);return d.getUTCDate()+'.'+(d.getUTCMonth()+1)+'.'+String(d.getUTCFullYear()).slice(2)};
const dow=n=>date(n).getUTCDay(),mon=n=>{const d=date(n);return(d.getUTCFullYear()-2025)*12+d.getUTCMonth()};
const DY=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'],MF=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'],MN=['ינו','פבר','מרץ','אפר','מאי','יוני','יולי','אוג','ספט','אוק','נוב','דצמ'];
const ml=i=>MF[i%12]+' '+(2025+(i/12|0));
const night=s=>s[1]>=44||s[1]<=4,part=h=>h>=44||h<=4?'לילה':h<24?'בוקר':h<34?'צהריים':'ערב';
const SET={reg:60,nw:30,occ:90,far:180,talk:30,noans:3,very:2,act:1,cool:60};
const TXT={call:['הודעה למי שלא היה הרבה זמן','{שם}, מה שלומך? כבר מזמן לא נפגשנו במשמרת, ורצינו לשמוע מה איתך. מתי נוח לדבר?'],fresh:['הודעה למי שרק התחיל','{שם}, מה שלומך? רצינו לשמוע איך הייתה ההתחלה אצלנו, ואם משהו יכול לעזור. מתי נוח לדבר?'],over:['הודעה אחרי קורס או תקופה עמוסה','{שם}, מה שלומך? חשבנו עליך ורצינו לשמוע איך הולך. מתי נוח לדבר?'],first:['תודה על משמרת ראשונה','{שם}, איך הייתה המשמרת אצלנו? שמחים שהצטרפת. לכל שאלה, אנחנו כאן.'],drive:['תודה על נהיגה ראשונה','{שם}, נהיגה ראשונה! זה צעד גדול, והתחנה מרוויחה ממנו. איך הרגשת מאחורי ההגה?'],back:['תודה למי שחזר','{שם}, כמה טוב לראות אותך שוב במשמרת. איך היה לחזור?']},fill=(S,k,n)=>(S.txt?.[k]||TXT[k][1]).replaceAll('{שם}',n);
const LV={very:'פעיל מאוד',act:'פעיל',part:'פעיל חלקית',down:'בירידה',ina:'לא פעיל',gone:'שנה ומעלה בלי משמרת',ret:'חזרה אחרי שנה',new0:'בלי משמרות מאז 2025',busy:'עסוק עד תאריך',stop:'הפסיק להתנדב',els:'פעיל במקום אחר'};
const FROM=num('2026-01-01');// סופרים רק מ-2026. שנת 2025 להשוואה בלבד
const sum=a=>a.reduce((x,y)=>x+y,0),med=a=>{const b=[...a].sort((x,y)=>x-y),n=b.length;return n%2?b[n>>1]:(b[n/2-1]+b[n/2])/2};
const logs=c=>Object.entries(c.log||{}).filter(x=>x[1]&&x[1].at).map(([id,l])=>({id,...l})).sort((a,b)=>b.at-a.at);
const localDay=t=>{const d=new Date(t);return num(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'))};
const HB=new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',month:'long',timeZone:'UTC'});
const HOL={'29 Elul':'ערב ראש השנה','1 Tishri':'ראש השנה','2 Tishri':'ראש השנה','9 Tishri':'ערב יום כיפור','10 Tishri':'יום כיפור','14 Tishri':'ערב סוכות','15 Tishri':'סוכות','21 Tishri':'ערב שמחת תורה','22 Tishri':'שמחת תורה','14 Nisan':'ליל הסדר','15 Nisan':'פסח','20 Nisan':'ערב שביעי של פסח','21 Nisan':'שביעי של פסח','5 Sivan':'ערב שבועות','6 Sivan':'שבועות'};
const hc={};const holiday=n=>hc[n]??=(()=>{const p=Object.fromEntries(HB.formatToParts(date(n)).map(x=>[x.type,x.value]));return HOL[p.day+' '+p.month]||''})();

// פרגון מסתכל על כל מה שקרה מאז הקובץ הקודם. אם לא ידוע מתי הוא היה: מתחילת החודש, ובתחילת חודש גם החודש הקודם
const since0=a=>{const d=date(a);return a-d.getUTCDate()-(d.getUTCDate()<15?date(a-d.getUTCDate()).getUTCDate():0)};
// מספר משמרות עגול מפרגנים תמיד, גם אם כבר פרגנו לאחרונה
const BIG=/^(y|a)\d+$/;
// חישוב מלא של אדם אחד
function look(p,asof,care,set,now,ctx){
 const sc=set&&set.since!=null&&set.since<asof?set.since:since0(asof),S={...SET,...set,since:sc,win:asof-sc},c=care||{},today=localDay(now),all=p.s.filter(s=>s[0]<=asof),next=[...(p.nx||[]),...p.s.filter(s=>s[0]>asof).map(s=>s[0])].filter(d=>d>=today&&d>asof).sort((a,b)=>a-b)[0]??null;
 const r={id:p.id,n:p.n,f:p.f||(p.n.match(/^(בת|בר|אם) (חן|שבע|אל|לי)(?= )/)||[p.n.split(' ')[0]])[0],ph:p.ph||'',g:p.g,r:p.r,x:p.x||{},all,next,care:c,log:logs(c).filter(l=>l.k!='rate'),rates:logs(c).filter(l=>l.k=='rate')};
 const last=all.length?all[all.length-1][0]:null,gap=last==null?null:asof-last;r.last=last;r.gap=gap;
 const cnt=(a,b)=>all.filter(s=>s[0]>a&&s[0]<=b).length;
 r.avg=cnt(asof-182,asof)/6;r.total=all.length;r.rate=last==null?0:cnt(last-182,last);r.y=all.filter(s=>s[0]>=FROM);
 const lastBefore=all.map((s,i)=>i&&s[0]-all[i-1][0]>=91?[all[i-1][0],s[0]]:0).filter(Boolean);r.breaks=lastBefore;
 const ret=lastBefore.filter(b=>b[1]-b[0]>=365&&asof-b[1]<=91).length;
 const by=last==null?'new0':gap>=365?'gone':gap>=91?'ina':ret?'ret':r.avg>=S.act?(gap>=60?'down':r.avg>=S.very?'very':'act'):'part';r.auto=by;
 const stopped=c.stop&&!(last!=null&&last>c.stop.at),busy=c.busy&&num(c.busy.to)>=today&&!stopped,snz=c.snz&&c.snz.to>=today;
 r.stopped=!!stopped;r.busy=!!busy;r.lv=stopped?'stop':busy?'busy':by;
 // השוואה לדוח השנתי: יש שם שעות, ואצלנו אין אף משמרת באותה שנה. מחליטים: els פעיל במקום אחר, no לא פעיל, ask מבררים
 r.hy=p.hy?p.hy[1]:0;r.hyY=p.hy?p.hy[0]:null;const y0=r.hyY?num(r.hyY+'-01-01'):0,none=r.hy>0&&!all.some(s=>s[0]>=y0&&s[0]<y0+365);r.nohere=none;
 const ac=none&&c.act&&c.act.y==r.hyY&&!(c.act.v=='no'&&r.hy>=c.act.h+20)?c.act:null;r.act=ac;r.chk=none&&!stopped&&!busy&&(!ac||ac.v=='ask'&&!(c.own&&c.own.n));
 if(!stopped&&!busy&&ac&&ac.v!='ask')r.lv=ac.v=='els'?'els':'ina';r.snz=snz?c.snz:null;
 // מי מטפל. מי שדיברו איתו נשאר במעקב עד שסוגרים, ולא נעלם
 r.own=stopped?null:c.own&&c.own.n?c.own:snz&&c.snz.by&&!busy&&c.snz.r!='נסגר'?{n:c.snz.by,by:c.snz.by,at:(r.log.find(l=>l.k=='call')||{at:now}).at,st:'follow',next:c.snz.r=='לא ענה'?'talk':'wait',due:c.snz.to+1}:null;
 r.fu=null;if(r.own){const b=last!=null&&(r.own.seen!=null?last>r.own.seen:last>=localDay(r.own.at));r.fu={st:r.own.st||'call',due:r.own.due??null,next:r.own.next||null,back:b,late:r.own.st=='follow'&&r.own.due!=null&&r.own.due<=today}}
 r.t3=cnt(asof-91,asof);r.p3=cnt(asof-182,asof-91);r.tr=r.t3-r.p3;r.y12=cnt(asof-365,asof);
 // למי להתקשר
 r.q=null;
 if(last!=null&&!stopped&&!busy&&!r.chk&&!(r.act&&r.act.v=='els')){
  const calls=r.log.filter(l=>l.k=='call'),lc=calls[0],over=c.busy&&num(c.busy.to)<today&&today-num(c.busy.to)<=60&&last<=num(c.busy.to)&&!calls.some(l=>localDay(l.at)>num(c.busy.to));
  const fresh=r.total<=5&&asof-all[0][0]<=365, // חזרה אחרי הפסקה ארוכה, ועדיין רק יום אחד: נשארים ברשימה 30 יום, עד משמרת ביום נוסף או עד שמישהו דיבר איתם
   U=[...new Set(all.map(s=>s[0]))],pv=U[U.length-2],brk=pv==null?0:last-pv,rb=pv==null?0:cnt(pv-182,pv),again=gap<=30&&brk>=(rb>=6?S.reg:S.occ)&&!calls.some(l=>localDay(l.at)>=last)&&!r.log.some(l=>/close|done/.test(l.k)&&localDay(l.at)>=last),
   kind=over?'over':again?'again':gap>365?null:gap>S.far?'far':fresh?(gap>=S.nw?'new':null):r.rate>=6?(gap>=S.reg?'reg':null):gap>=S.occ?'occ':null;
  if(kind&&!snz){const t={over:()=>`התאריך של "${c.busy.why}" עבר ב-${fd(num(c.busy.to))}. זה הזמן להזמין בחזרה.`,far:()=>`${gap} ימים בלי משמרת. האחרונה ב-${fd(last)}.`,new:()=>r.total==1?`משמרת ראשונה לפני ${gap} ימים, ועוד אין שנייה.`:`${r.total} משמרות בתחילת הדרך, וכבר ${gap} ימים בלי משמרת.`,reg:()=>`${gap} ימים בלי משמרת. לפני כן היו ${r.rate} משמרות בחצי שנה.`,occ:()=>`${gap} ימים בלי משמרת. בדרך כלל מגיעים מדי פעם.`,again:()=>`משמרת אחת ב-${fd(last)}, אחרי הפסקה של ${brk} ימים.${rb>=6?` לפני ההפסקה היו ${rb} משמרות בחצי שנה.`:''} לוודא שממשיכים.`}[kind]();
   r.q={kind,t:t+(lc&&localDay(lc.at)>last&&lc.r=='דיברנו'?` דיברנו ב-${fd(localDay(lc.at))}, ועדיין אין משמרת.`:lc&&lc.r=='לא ענה'&&localDay(lc.at)>last?` בפעם הקודמת לא הייתה תשובה.`:'')}}}
 // על מה לפרגן: כל הסיבות ב-ideas.js. מציעים רק מה שקרה בימים האחרונים, ושעוד לא נשלח ולא נדחה
 r.pr=null;if(S.lite)return r;r.cnt30=cnt(asof-30,asof);r.cnt6=cnt(asof-212,asof-30)/6;
 const thx=r.log.find(l=>l.k=='thanks'),done=new Set(r.log.filter(l=>l.rs&&(l.k=='thanks'||l.k=='no')).map(l=>l.rs));r.done=done;
 const good=r.log.filter(l=>l.k=='good').map(l=>({k:'good_'+l.id,g:'אישי',w:10,d:localDay(l.at),t:l.n,a:'שמענו עליך',b:'משהו טוב.',n:null,u:l.n,s:'זה לא מובן מאליו.',h:'beat',m:`${r.f}, שמענו על ${l.n}. זה לא מובן מאליו. תודה!`,at:l.at}));
 r.ideas=()=>[...good,...ID.ideas(api,r,asof,ctx,S,now)];
 const fg=good.filter(l=>now-l.at<Math.max(31,S.win)*DAY&&!done.has(l.k)&&!(thx&&thx.at>l.at)),can=last!=null&&!stopped&&(!r.q||r.q.kind=='again')&&gap<S.win,quiet=thx&&now-thx.at<S.cool*DAY,seen=thx?thx.as??localDay(thx.at):-1;r.thx=thx||null;
 const ev=[...fg,...(can?ID.ideas(api,r,asof,ctx,S,now).filter(e=>e.w>=4&&e.g!='מדע'&&!/^sum/.test(e.k)&&e.d>S.since&&!done.has(e.k)&&(!quiet||BIG.test(e.k))):[])];if(ev.length)r.pr=ev[0];r.prn=ev.length;
 return r}

// הסדר ברשימה: שני קבועים, חדש אחד, אחד שמגיע מדי פעם, ואחד שחזר ועוד לא ברור אם ממשיך
function order(L){const g=k=>L.filter(r=>r.q&&r.q.kind==k).sort((a,b)=>b.rate-a.rate||a.gap-b.gap||(a.id<b.id?-1:1)),o=[...g('over')],R=g('reg'),N=g('new'),O=g('occ'),A=g('again');while(R.length||N.length||O.length||A.length){o.push(...R.splice(0,2),...N.splice(0,1),...O.splice(0,1),...A.splice(0,1))}return o}
const sunday=now=>{const d=new Date(now);d.setHours(0,0,0,0);d.setDate(d.getDate()-d.getDay());return+d};
function week(L,set,now){const w=sunday(now),A=order(L.filter(r=>!r.own&&!r.old)),pa=L.filter(r=>r.pr).sort((a,b)=>b.pr.w-a.pr.w||b.pr.d-a.pr.d||(a.id<b.id?-1:1));
 return{old:order(L.filter(r=>!r.own&&r.old)),all:A,fresh:A.filter(r=>r.nw),wait:A.filter(r=>!r.nw),far:L.filter(r=>!r.own&&r.q&&r.q.kind=='far').sort((a,b)=>b.rate-a.rate||a.gap-b.gap),did:L.filter(r=>r.log.some(l=>l.k=='call'&&l.at>=w)),thanks:pa,thanked:L.filter(r=>r.log.some(l=>l.k=='thanks'&&l.at>=w))}}
// מי כבר היה ברשימה בקובץ הקודם. מי שלא היה, מסומן כחדש
function before(P,since,set){const now=+date(since)+DAY/2,o={};P.forEach(p=>{const r=look({...p,s:p.s.filter(s=>s[0]<=since)},since,{},{...set,since:null,lite:1},now);if(r.q&&r.q.kind!='far')o[p.id]=r.q.kind});return o}

// ניתוח אישי לכרטיס
const hm=h=>(h/2|0)+':'+(h%2?'30':'00');
function insight(r,asof,set){const a=r.y.length>=5?r.y:r.all,n=a.length;if(!n)return null;
 const yb=r.all.filter(s=>s[0]>asof-365),src=yb.length>=5?yb:r.all,w=Array(7).fill(0);src.forEach(s=>w[dow(s[0])]++);const mw=Math.max(...w),d0=w.indexOf(mw),firm=src.length>=6&&mw/src.length>=.25,same=src.filter(s=>dow(s[0])==d0),hr=Math.round(med(same.map(s=>s[1])));
 const dr=a.filter(s=>s[3]&1).length,at=a.filter(s=>s[3]&2).length,ng=a.filter(night).length,wk=a.filter(s=>dow(s[0])>4).length,cnt=(x,y)=>r.all.filter(s=>s[0]>x&&s[0]<=y).length,q3=cnt(asof-91,asof),z3=cnt(asof-182,asof-91),y1=cnt(asof-365,asof),y0=cnt(asof-730,asof-365),T=[],of=k=>`${k} מתוך ${n} משמרות`,add=(p,t,x)=>T.push([p,t,x]);
 const fresh=r.all[0][0]>=asof-540&&r.all[0][0]>=120,fdr=r.all.findIndex(s=>s[3]&1),newD=fdr>=10&&r.all[fdr][0]>asof-270&&dr>=4;
 if(q3>=6&&q3>=z3*1.6)add(5,'במגמת עלייה',`${q3} משמרות ב-3 החודשים האחרונים, לעומת ${z3} ב-3 שלפניהם`);
 if(newD)add(4.8,'נהיגה חדשה',`נהיגה ראשונה ב-${fd(r.all[fdr][0])}`);if(fresh)add(4.6,'פנים חדשות בתחנה',`משמרת ראשונה ב-${fd(r.all[0][0])}`);
 if(wk>=8&&wk/n>=.3)add(4.4,'זמינות בסופי שבוע',`${of(wk)} בשישי או בשבת`);if(at>=5&&at/n>=.25)add(4.2,'גם אט"ן, לא רק לבן',of(at));if(dr>=5&&dr/n>=.25)add(4,'נהיגה',of(dr));if(ng>=5&&ng/n>=.15)add(3.7,'נכונות גם ללילות',of(ng));
 if(firm)add(2,'הזמן הקבוע',`יום ${DY[d0]}, סביב ${hm(hr)}`);T.sort((x,y)=>y[0]-x[0]);
 const no=[];if(n>=10){if(!ng)no.push('לילות');if(!wk)no.push('שישי ושבת');if(!at)no.push('אט"ן');if(!dr)no.push('נהיגה');if(!a.some(s=>s[3]&4))no.push('אבטחות')}
 const gp=r.all.slice(1).map((s,i)=>s[0]-r.all[i][0]).filter(d=>d>0),W=Array(7).fill(0);a.forEach(s=>W[dow(s[0])]++);const lone=n>=10?W.map((c,i)=>[c,i]).filter(o=>!o[0]).map(o=>DY[o[1]]):[],fx=[];
 if(gp.length>=6)fx.push(['קצב רגיל',`משמרת כל ${Math.round(med(gp))==1?'יום':Math.round(med(gp))+' ימים'} בערך`]);
 {const mm={};r.all.forEach(s=>mm[mon(s[0])]=(mm[mon(s[0])]||0)+1);const b=Object.entries(mm).sort((u,v)=>v[1]-u[1]||v[0]-u[0])[0];if(b&&b[1]>=3)fx.push(['החודש הכי חזק',`${ml(+b[0])}, ${b[1]} משמרות`])}
 {const g=r.all.slice(1).map((s,i)=>[s[0]-r.all[i][0],r.all[i][0],s[0]]).sort((u,v)=>v[0]-u[0])[0];if(g&&g[0]>=45)fx.push(['ההפסקה הכי ארוכה',`${g[0]} ימים, מ-${fd(g[1])} עד ${fd(g[2])}`])}
 const pr=(r.x.tm?r.x.tm.map(({i,d:D})=>{const e=D.filter(d=>d>asof-365);return[set?.nm?.(i)||'',e.length,D[D.length-1]]}).filter(o=>o[0]&&o[1]>3).sort((u,v)=>v[1]-u[1]):r.x.pr||[]),best=pr.find(o=>asof-o[2]<=120)||null,lost=pr.find(o=>o[1]>=10&&asof-o[2]>=90)||null,mg=(r.x.mg||[]).filter(o=>o[1]>=3).sort((u,v)=>v[1]-u[1])[0],on=mg||best||pr[0];
 const o=[],watch=[],when=firm?`ביום ${DY[d0]} סביב ${hm(hr)}`:'בזמן שנוח';
 if(r.q){const g=r.g;
  o.push(r.q.kind=='over'?`להתקשר אל ${r.f} ולשאול איך עבר ("${r.care.busy.why}")`:r.q.kind=='again'?`להתקשר אל ${r.f} ולשאול איך היה לחזור, ומתי המשמרת הבאה`:r.q.kind=='new'?`להתקשר אל ${r.f} ולשאול איך הייתה ההתחלה, ומה היה חסר`:`להתקשר אל ${r.f}. ${g&&g<=22?'בגיל הזה הרבה משתנה: לימודים, צבא, עבודה. לשאול מה חדש, בלי ללחוץ':g>=60?'קודם כול לשאול מה שלומך, ורק אחר כך לדבר על משמרות':'לשאול מה שלומך, ואם משהו השתנה'}`);
  o.push(on&&on[1]>=3?`אין מענה? לבקש מ${on[0].split(' ')[0]} ליצור קשר. היו להם ${on[1]} משמרות ביחד`:'אין מענה? הודעה אישית, ולנסות שוב אחרי 3 ימים');
  o.push(`להציע משמרת אחת ${when}${r.q.kind=='new'?', עם צוות נעים שמכיר חדשים':best&&best[1]>=3?`, ביחד עם ${best[0].split(' ')[0]}`:''}`)}
 else{o.push(r.next!=null?`להגיד תודה פנים אל פנים: יש שיבוץ ב-${fd(r.next)}`:`להגיד תודה פנים אל פנים, לפני משמרת${firm?`. בדרך כלל ${when}`:''}`);
  o.push(/חונך/.test(r.r||'')?'לשאול איך החניכה, ומי מהנהגים החדשים צריך עוד עזרה':newD?'לשאול איך מרגישה הנהיגה, ומה עוד יכול לעזור':dr>=20&&dr/n>.6?(r.g>=55?'לבקש עצה: מה הכי חשוב ללמד נהג חדש?':'לשאול אם מתאים ללוות נהג חדש'):fresh?'לשאול איך השנה הראשונה, ומה היה חסר בהתחלה':r.g&&r.g<=22?'לשאול מה הצעד הבא שמעניין: קורס, אט"ן או הדרכה':'לשאול מה הכי טוב במשמרות, ומה כדאי לשפר');
  if(lost&&r.gap<=60)o.push(`לשבץ שוב ביחד עם ${lost[0].split(' ')[0]}`);else if(wk>=8&&wk/n>=.3)o.push('להגיד תודה גם לבית, על סופי השבוע')}
 if(lost)watch.push(`${lost[1]} משמרות ביחד עם ${lost[0].split(' ')[0]}, ומאז ${fd(lost[2])} אף אחת`);
 if(asof>=700&&y0>=10&&y1<=y0*.75)watch.push(`${y1} משמרות בשנה האחרונה, לעומת ${y0} בשנה שלפניה`);
 const l30=cnt(asof-30,asof);if(l30>=8&&l30>=r.avg*1.6)watch.push(`${l30} משמרות ב-30 הימים האחרונים. לוודא שזה לא יותר מדי`);
 const msg=r.q?fill(set||{},{new:'fresh',over:'over',again:'back'}[r.q.kind]||'call',r.f):r.pr?r.pr.m:null;
 return{traits:T,o,watch,msg,no,lone,fx}}

// קריאת קובץ משמרות: שורות גולמיות מאקסל, תאריכים כמספרים סידוריים
function readRows(rows){const H=rows.findIndex(r=>r&&r.some(c=>/^(טלפון|נייד|טלפון נייד)$/.test(String(c||'').trim())));if(H<0)return null;
 const h=rows[H].map(c=>String(c||'').trim()),col=x=>h.findIndex(c=>x.test(c)),C={ph:col(/^(טלפון|נייד|טלפון נייד)$/),a:col(/^(תחילת המשמרת|תאריך התחלה)$/),b:col(/^סיום המשמרת$/),t:col(/^שם המשמרת$/),f:col(/^שם פרטי$/),l:col(/^שם משפחה$/),n:col(/^שם$/),hs:col(/^התחלה$/),p:col(/^משמרת$/),k:col(/^סוג$/),hr:col(/^שעות$/),d:col(/^נהג$/)};
 if(C.a<0)return null;const out=[];
 for(const r of rows.slice(H+1)){if(!r||typeof r[C.a]!='number')continue;const v=(i)=>i<0?'':String(r[i]??''),tx=v(C.t)+' '+v(C.p)+' '+v(C.k);let ser=r[C.a],day=Math.floor(ser+1e-6)-45658,fr=ser-Math.floor(ser+1e-6);if(C.hs>=0&&typeof r[C.hs]=='number')fr=r[C.hs]%1;let st=Math.round(fr*48);
  const real=st>0||C.b>=0&&typeof r[C.b]=='number'&&/לילה/.test(tx);const du=C.b>=0&&typeof r[C.b]=='number'?Math.round((r[C.b]-ser)*48):C.hr>=0&&+r[C.hr]?Math.round(r[C.hr]*2):16;
  if(/לילה/.test(tx)&&st<=4&&C.hs<0){day--;st=46}else if(!real)st=/לילה/.test(tx)?46:/בוקר/.test(tx)?14:/ערב/.test(tx)?35:20;else if(st<=4&&C.hs<0){day--;st=46}
  let ph=v(C.ph).replace(/\D/g,'').replace(/^972/,'0');if(ph.length==9&&ph[0]=='5')ph='0'+ph;
  out.push({ph,n:(C.n>=0?v(C.n):v(C.f)+' '+v(C.l)).replace(/\s+/g,' ').trim(),s:[day,st,du>0&&du<=48?du:16,(/נהג/.test(tx)||v(C.d)=='כן'?1:0)|(/אט.{0,2}ן|ALS/i.test(tx)?2:0)|(/אבטח/.test(tx)?4:0)]})}
 return out}
// דוח שנתי: שורה לכל מתנדב, עם שעות והכשרה ראשית
function readReport(rows){const H=rows.findIndex(r=>r&&r.some(c=>String(c||'').trim()=='שעות פעילות')&&r.some(c=>/^(טלפון נייד|נייד|טלפון)$/.test(String(c||'').trim())));if(H<0)return null;const h=rows[H].map(c=>String(c||'').trim()),i=x=>h.findIndex(c=>x.test(c)),C=[/^(טלפון נייד|נייד|טלפון)$/,/^שם פרטי$/,/^שם משפחה$/,/^שעות פעילות$/,/^הכשרה ראשית$/].map(i);
 return rows.slice(H+1).filter(r=>r&&r[C[1]]).map(r=>({ph:String(r[C[0]]??'').replace(/\D/g,'').replace(/^972/,'').replace(/^0/,''),n:r[C[1]]+' '+(r[C[2]]??''),h:+String(r[C[3]]??'').replace(/,/g,'')||0,q:String(C[4]<0?'':r[C[4]]??'')}))}
function role(q,old){old=old||'';const m=[['נהג / חובש בכיר','נהג חובש בכיר'],['נהג אמבולנס','נהג'],['חניך קורס פראמדיק','קורס פרמדיק'],['פראמדיק','פרמדיק'],['חובש בכיר','חובש בכיר'],['חניך קורס חובשים','קורס חובשים'],['חובש','חובש'],['מגיש עזרה ראשונה','מע"ר'],['רופא','רופא']].find(x=>q.includes(x[0])),n=/^פרש|מגישי/.test(q)?'':m?m[1]:q=='אח'?q:'';
 return !n||/חונך|משתלם נהיגה/.test(old)?old:/^נהג/.test(old)&&!/^נהג/.test(n)?(n=='חובש בכיר'?'נהג חובש בכיר':'נהג'):n}
// מתאימים לפי טלפון וגם שם. כשאין טלפון ברשימה, רק לפי שם מלא שמופיע פעם אחת
function applyReport(people,rep,y){const w=t=>String(t).replace(/\([^)]*\)/g,'').replace(/[^א-ת ]/g,' ').split(/\s+/).filter(Boolean),key=t=>w(t).sort().join(' '),B={},N={};rep.forEach(r=>{(B[r.ph]??=[]).push(r);(N[key(r.n)]??=[]).push(r)});let hit=0,rl=0;const miss=[];
 const P=people.map(p=>{const ph=(p.ph||'').replace(/\D/g,'').replace(/^0/,''),a=w(p.n),g=ph?(B[ph]||[]).find(r=>w(r.n).some(x=>a.includes(x))):(N[key(p.n)]||[]).length==1?N[key(p.n)][0]:null;if(!g){miss.push(p.n);return p}hit++;const nr=role(g.q,p.r);if(nr!=(p.r||''))rl++;return{...p,r:nr,hy:[y,Math.round(g.h)]}});return{P,hit,rl,miss}}
// לוח השיבוצים של התחנה: גיליון לכל חודש, עמודה לכל משמרת, ושמות בלי טלפון. מתאימים לפי שם, ורק כשהוא ברור
// שמות שכתובים אחרת בקבצים. הרשימה שמורה במקום הנעול, ולא בקוד
let NICK=[];const setNick=a=>{NICK=(a||[]).map(x=>String(x).split('=').map(y=>y.trim())).filter(x=>x[0]&&x[1])};
function finder(people,nick){const cl=t=>String(t??'').replace(/[\u200e\u200f\u202a-\u202e\u0591-\u05C7]/g,'').replace(/\([^)]*\)/g,' ').replace(/["'׳״`’.]/g,'').replace(/[^א-ת ]/g,' ').replace(/\s+/g,' ').trim(),
 FN={ך:'כ',ם:'מ',ן:'נ',ף:'פ',ץ:'צ'},sk=x=>x.replace(/[ךםןףץ]/g,c=>FN[c]).replace(/[ויאהע]/g,'').replace(/ט/g,'ת').replace(/ק/g,'כ').replace(/ס/g,'ש'),lt=x=>x[0]+x.slice(1).replace(/[ךםןףץ]/g,c=>FN[c]).replace(/[וי]/g,''),same=(x,y,eq)=>x==y||sk(x).length>2&&sk(x)==sk(y)||eq&&lt(x).length>2&&lt(x)==lt(y),
 AL=Object.fromEntries(NICK.map(([a,b])=>[cl(a),cl(b)])),
 JOB=/^(שרל|תחנה|קס|מרחבי|סטרילי|משתלם|משתלמת|צפיה|צפייה|נהיגה|חובש|חובשת|נהג|חונך|חונכת|חסר|דרוש|פתוח|סגור|מתנדב|עובד|פרמדיק|אטן|מודיעין|מבוטל|ביטול|לבן|ליווי|נוער|רגיל|צהל)$/;
 (nick||[]).slice(1).forEach(r=>{if(r&&r[0]&&r[1]&&!AL[cl(r[1])])AL[cl(r[1])]=cl(r[0])});
 const ix=people.map(p=>({p,t:cl(p.n).split(' ').filter(w=>w.length>1)})),by={},_m=0;ix.forEach(o=>(by[[...o.t].sort().join(' ')]??=[]).push(o.p));
 const find=v=>{let n=cl(v);if(AL[n])n=cl(AL[n]);let t=n.split(' ').filter(w=>w.length>1&&!JOB.test(w));if(t.length<2)return null;n=t.join(' ');if(AL[n]){n=cl(AL[n]);t=n.split(' ')}const c=by[[...t].sort().join(' ')];if(c?.length==1)return c[0];
  const z=ix.filter(o=>o.t.length>1&&(t.every(w=>o.t.some(q=>same(w,q,o.t.length==t.length)))||o.t.every(q=>t.some(w=>same(w,q,o.t.length==t.length)))));return z.length==1?z[0].p:n};return{find,cl}}
function readSchedule(book,people,fromMon){const{find}=finder(people,book['כינויים']),memo={},
 hm=v=>typeof v=='number'?Math.round(v%1*48):(g=>g?+g[1]*2+(+(g[2]||0)>=30?1:0):null)(String(v||'').match(/^\s*(\d{1,2}):?(\d\d)?/)),rows=[],un={};let sheets=0;
 for(const name in book){const[mn,yr]=name.trim().split(/\s+/),mo=MF.indexOf(mn),M=(+yr-2025)*12+mo;if(mo<0||!(M>=fromMon))continue;const R=book[name],H=R.findIndex(r=>r&&r.some(c=>/משמרת/.test(String(c||''))));if(H<0)continue;sheets++;const hd=R[H].map(c=>String(c||''));let day=null,st=null,en=null;
  for(const r of R.slice(H+1)){if(!r)continue;const lb=String(r[2]||'');if(/התחלה/.test(lb)){const g=String(r[0]??'').match(/^(\d{1,2})/);day=g?+g[1]:(day||0)+1;st=r;en=null;continue}if(/סיום/.test(lb)){en=r;continue}if(!/נהג|מלווה/.test(lb)||!day||day>31)continue;
   for(let c=3;c<r.length;c++){const v=r[c];if(typeof v!='string'||!/[א-ת]{2}/.test(v))continue;const p=memo[v]??=find(v)||0;if(!p)continue;if(typeof p=='string'){un[p]=(un[p]||0)+1;continue}
    const h=hd[c]||'',nt=/לילה/.test(h);let a=hm(st?.[c]),b=hm(en?.[c]);if(a===0&&(!nt||b==null||b>=40))a=b=null;rows.push({id:p.id,s:[num(`${yr}-${String(mo+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`)-(nt&&/לפני/.test(h)?1:0),a??(nt?46:/בוקר/.test(h)?14:/תגבור/.test(h)?20:35),a!=null&&b!=null?(b-a+48)%48||16:16,(/נהג/.test(lb)?1:0)|(/אט"?ן/.test(h)?2:0)|(/אבטחה/.test(h)?4:0)]})}}}
 return sheets?{rows,un}:null}
// עם מי יוצאים: כל עמודה בלוח ביום אחד היא צוות אחד. קוראים את כל החודשים שבקובץ, ולכן זה תמיד מחושב מחדש
function readCrews(book,people,kind){const{find}=finder(people,book['כינויים']),memo={},G={};
 for(const name in book){const[mn,yr]=name.trim().split(/\s+/),mo=MF.indexOf(mn);if(mo<0||!(+yr>2024))continue;const R=book[name],H=R.findIndex(r=>r&&r.filter(c=>(kind=='atan'?/אט"?ן/:/משמרת/).test(String(c||''))).length>(kind=='atan'?3:0));if(H<(kind=='atan'?1:0))continue;
  let cur='';const own=R[H].map((h,c)=>{if(kind!='atan')return c>2&&/משמרת|אבטחה/.test(String(h||''));if(R[H-1][c])cur=String(R[H-1][c]).trim();return!!h&&cur=='מודיעין'});let day=null;
  for(const r of R.slice(H+1)){if(!r)continue;const lb=String(r[2]||'');if(kind=='atan'){const g=String(r[0]??'').match(/^(\d{1,2})(\.0)?$/);if(g)day=+g[1]}else if(/התחלה/.test(lb)){const g=String(r[0]??'').match(/^(\d{1,2})/);day=g?+g[1]:(day||0)+1}
   if(!day||day>31||!lb||/התחלה|סיום|הערות/.test(lb))continue;
   own.forEach((o,c)=>{const v=r[c];if(!o||typeof v!='string'||!/[א-ת]{2}/.test(v))return;const q=memo[v]??=find(v)||0;if(!q||typeof q=='string')return;const h=String(R[H][c]),nt=/לילה/.test(h)&&(kind=='atan'||/לפני/.test(h)),d=num(`${yr}-${String(mo+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`)-(nt?1:0);(G[d+'|'+name+c]??={d,s:new Set}).s.add(q.id)})}}
 return Object.values(G)}
// לכל אחד: עם מי באותו צוות, ובאילו ימים. מצטרף למה שכבר שמור, כי לא בכל קובץ יש את כל החודשים
function crews(people,cr,last){const Z={},ad=(a,b,d)=>((Z[a]??={})[b]??=new Set).add(d);people.forEach(p=>(p.x?.tm||[]).forEach(o=>o.d.forEach(d=>ad(p.id,o.i,d))));
 for(const k in cr)for(const g of cr[k]){if(g.d>last||g.d<0)continue;const L=[...g.s];for(const a of L)for(const b of L)if(a!=b)ad(a,b,g.d)}
 return people.map(p=>{const z=Z[p.id];return z?{...p,x:{...p.x,tm:Object.entries(z).map(([i,s])=>({i,d:[...s].sort((a,b)=>a-b)})).sort((a,b)=>b.d.length-a.d.length)}}:p})}
// מה שרואים בדף: מי קבוע, ומי היה פעם קבוע וכבר לא
function mates(r,asof,byId,P){const x=r.x||{},T=x.tm,L=(T?T.map(o=>[o.i,o.d]):(x.pr||[]).map(o=>[o[0],null,o])).map(([i,D,o])=>D?{i,n:byId(i)?.n,all:D.length,yr:D.filter(d=>d>asof-365).length,q:D.filter(d=>d>asof-91).length,last:D[D.length-1]}:{n:i,all:o[1],yr:o[1],q:asof-o[2]<91?1:0,last:o[2]}).filter(o=>o.n),ok=r.gap<91;
 // ספירה קודמת של 2026, שנבדקה שם שם. אם היא מצאה יותר, היא הנכונה
 if(T&&asof<760)(x.pr||[]).forEach(([n,k,l])=>{let o=L.find(o=>o.n==n);if(!o)L.push(o={n,all:0,yr:0,q:0,last:l});if(k>o.yr){o.yr=k;o.all=Math.max(o.all,k);o.last=Math.max(o.last,l);o.q||=asof-o.last<91?1:0}});
 let near=[];if(ok&&T&&P){const mine=new Set(T.flatMap(o=>o.d)),C=Object.fromEntries(T.map(o=>[o.i,new Set(o.d)])),S=new Set(r.all.filter(s=>s[0]>asof-365&&mine.has(s[0])).map(s=>s[0]*3+grp(s[1])));
  near=P.filter(p=>p.id!=r.id&&p.x?.tm).map(p=>{const his=new Set(p.x.tm.flatMap(o=>o.d)),w=new Set(p.s.filter(s=>S.has(s[0]*3+grp(s[1]))&&his.has(s[0])).map(s=>s[0])),t=[...(C[p.id]||[])].filter(d=>d>asof-365).length;return{n:p.n,a:w.size,b:t}}).filter(o=>o.a>7&&o.b<2).sort((a,b)=>b.a-a.a).slice(0,3)}
 return{now:L.filter(o=>o.q&&o.yr>2).sort((a,b)=>b.yr-a.yr||b.last-a.last).slice(0,5),was:ok?L.filter(o=>!o.q&&o.all>4).sort((a,b)=>b.all-a.all).slice(0,3):L.filter(o=>o.all>2).slice(0,5),near}}
// מה שכבר קרה נכנס למשמרות. מה שעוד לא קרה נשמר בצד, ומתחלף בכל העלאה, כדי ששיבוץ שהתבטל לא ייספר
// 00:00 עד 23:00 בלוח פירושו שלא מילאו שעות. זאת לא משמרת לילה
const noHr=s=>s[1]==0&&s[2]>=40;
// k: מאיזה קובץ זה הגיע. לכל קובץ יש שיבוצים עתידיים משלו, כדי שקובץ אחד לא ימחק את של האחר
function mergeSchedule(people,sc,last,k='sched'){const nx={},past=[];sc.rows.forEach(r=>r.s[0]>last?(nx[r.id]??=new Set).add(r.s[0]):past.push(r));const by={},add=[];let dup=0;
 const P=people.map(p=>{const q={...p,s:p.s.filter(s=>!noHr(s))},nk={...(p.nk||(p.nx?{sched:p.nx}:{}))};delete nk[k];if(nx[p.id])nk[k]=[...nx[p.id]].sort((a,b)=>a-b);const u=[...new Set(Object.values(nk).flat())].sort((a,b)=>a-b);if(u.length){q.nk=nk;q.nx=u}else{delete q.nk;delete q.nx}return by[p.id]=q});
 for(const r of past){const p=by[r.id],e=twin(p.s,r.s,r.u);if(e>=0){dup++;const o=p.s[e];p.s[e]=[o[0],o[1],o[2],o[3]|r.s[3]]}else{p.s.push(r.s);add.push([p,r.s])}}P.forEach(p=>p.s.sort((a,b)=>a[0]-b[0]||a[1]-b[1]));return{P,add,dup,skip:0,un:[],fut:Object.keys(nx).length,asof:past.reduce((m,r)=>Math.max(m,r.s[0]),0)}}
// אותה משמרת בשני קבצים: אותו יום, ואותו חלק של היום או התחלה במרחק של פחות מ-4 שעות
const twin=(S,s,u)=>{if(s[3]&4){const z=S.findIndex(o=>o[0]==s[0]&&(u||o[3]&4));if(z>=0)return z}const e=S.findIndex(o=>o[0]==s[0]&&grp(o[1])==grp(s[1]));return e>=0?e:S.findIndex(o=>o[0]==s[0]&&grp(o[1])!=2&&grp(s[1])!=2&&Math.abs(o[1]-s[1])<8)};
// שיבוצי אט"ן: גיליון לכל חודש וכל תחנות המרחב. לוקחים רק את מודיעין. הצבע של השם אומר מה התפקיד, ולכן בת שירות, משתלם חוץ ושר"ל לא נכנסים
function readAtan(book,col,people,fromMon){const{find}=finder(people),memo={},rows=[],un={};let sheets=0;const hm=v=>typeof v=='number'?Math.round(v%1*48):(g=>g?+g[1]*2+(+g[2]>=30?1:0):null)(String(v||'').match(/(\d{1,2}):(\d\d)/));
 for(const name in book){const[mn,yr]=name.trim().split(/\s+/),mo=MF.indexOf(mn),M=(+yr-2025)*12+mo;if(mo<0||!(M>=fromMon))continue;const Q=book[name],H=Q.findIndex(r=>r&&r.filter(c=>/אט"?ן/.test(String(c||''))).length>3);if(H<1||!Q.slice(H,H+12).some(r=>r&&/פר?א?מדיק|פראמדיק/.test(String(r[2]||''))))continue;
  let st=Q[H-1],cur='';const own=Q[H].map((h,c)=>{if(st[c])cur=String(st[c]).trim();return h&&cur=='מודיעין'});if(!own.some(Boolean))continue;sheets++;
  const bad=new Set(['FF00FFFF','FF38761D','FF6AA84F','FF274E13'].map(x=>x.slice(2)));(Q[0]||[]).forEach((t,c)=>{if(/בת שירות|משתלם חוץ|שר"?ל/.test(String(t||''))){const k=col(name,0,c);if(k)bad.add(k)}});
  let day=null,a=null,b=null;for(let i=H+1;i<Q.length;i++){const r=Q[i];if(!r)continue;const g=String(r[0]??'').match(/^(\d{1,2})(\.0)?$/);if(g){day=+g[1];a=b=null}const lb=String(r[2]||'');if(/התחלה/.test(lb)){a=r;continue}if(/סיום/.test(lb)){b=r;continue}if(!day||day>31||!lb||/הערות/.test(lb))continue;
   own.forEach((o,c)=>{const v=r[c];if(!o||typeof v!='string'||!/[א-ת]{2}/.test(v))return;const k=col(name,i,c);if(k&&bad.has(k))return;const p=memo[v]??=find(v)||0;if(!p)return;if(typeof p=='string'){un[p]=(un[p]||0)+1;return}
    const h=String(Q[H][c]),nt=/לילה/.test(h),x=hm(a?.[c]),y=hm(b?.[c]),s=x??(nt?46:/בוקר/.test(h)?14:/תגבור/.test(h)?20:/ערב/.test(h)?30:20);rows.push({id:p.id,s:[num(`${yr}-${String(mo+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`)-(nt&&s>=40?1:0),s,x!=null&&y!=null?(y-x+48)%48||16:16,2|(/נהג/.test(lb)?1:0)]})})}}
 return sheets?{rows,un}:null}
// אבטחות: אין מבנה קבוע. מחפשים תאריך (בשורה, מעל העמודה, או בשורה שלמעלה), ולידו שמות או טלפונים שמוכרים לנו
function readEvents(book,people,today){const{find}=finder(people),memo={},ph={},rows=[],un={},seen=new Set;people.forEach(p=>{const d=(p.ph||'').replace(/\D/g,'').slice(-9);if(d.length==9)ph[d]=p});
 const Y=date(today).getUTCFullYear(),mk=(d,m,y)=>{if(!(d>=1&&d<=31&&m>=1&&m<=12))return null;const f=yy=>{const x=Date.UTC(yy,m-1,d);return new Date(x).getUTCDate()==d?Math.round((x-D0)/DAY):null};if(y)return f(y<100?2000+y:y);const n=f(Y);return n==null?null:n>today+200?f(Y-1):n<today-250?f(Y+1):n},
 dt=v=>{if(typeof v=='number')return v>45600&&v<48000?Math.floor(v+1e-6)-45658:null;const g=String(v??'').match(/(?:^|[^\d.\/:])(\d{1,2})[.\/](\d{1,2})(?:[.\/](\d{4}|\d{2}))?(?![\d:])/);return g?mk(+g[1],+g[2],+g[3]||0):null},
 tm=v=>typeof v=='number'?(v>0&&v<1?[Math.round(v*48)]:v>45600&&v%1>.01?[Math.round(v%1*48)]:[]):[...String(v??'').matchAll(/(?:^|\D)([01]?\d|2[0-3]):([0-5]\d)(?!\d)/g)].map(g=>+g[1]*2+(+g[2]>=30?1:0));
 for(const name in book){const Q=book[name],cd={},hit=new Set,maybe=[];let ch={},last=null,lt=[];
  Q.forEach(r=>{if(!r)return;let rd=null,T=[];const N=[],line=r.map(c=>String(c??'')).join(' ');r.forEach((v,c)=>{if(v==null||v==='')return;const d=dt(v);T.push(...tm(v));if(d!=null){cd[c]=d;rd??=d;if(typeof v=='number')return}
    if(typeof v=='string'&&/^\s*(שם|שמות|נהג|נהגים|נהג\/ת|מתנדב|מתנדבים|חובש|חובשים|צוות|מאבטחים|מלווה|תאריך|אירוע|טלפון|נייד)/.test(v)&&v.trim().split(/\s+/).length<4&&!/:\s*\S/.test(v)){ch[c]=v;return}
    String(v).split(/[,;\n+\/&]|\s-\s|\sו-/).forEach(x=>{const dg=x.replace(/\D/g,'');const p=dg.length>=9&&dg.length<=12&&ph[dg.slice(-9)];if(p)return N.push([p,c,x]);if(!/[א-ת]{2}/.test(x))return;const w=x.replace(/^\s*(נהג|נהגת|חובש|חובשת|צוות|מתנדבים?|מע"ר)\s*:?\s+/,''),z=memo[w]??=find(w)||0;if(!z)return;typeof z=='string'?maybe.push([z,c]):N.push([z,c,x])})});
   if(rd!=null){last=rd;lt=[]}if(T.length)lt=T;if(/בוטל|מבוטל/.test(line))return;
   N.forEach(([p,c,x])=>{const d=rd??cd[c]??last;if(d==null)return;hit.add(c);const s=lt[0]??32,e=lt[1],k=p.id+d,f=4|(/נהג/.test(ch[c]||'')||/^\s*נהג/.test(x)||N.length==1&&r.some(v=>/^\s*נהגת?\s*$/.test(String(v??'')))?1:0);if(seen.has(k)){const o=rows.find(q=>q.id==p.id&&q.s[0]==d);o.s[3]|=f;return}seen.add(k);rows.push({id:p.id,u:lt[0]==null?1:0,s:[d,s,e!=null?(e-s+48)%48||12:12,f]})})});
  maybe.forEach(([z,c])=>{if(hit.has(c))un[z]=(un[z]||0)+1})}
 return rows.length?{rows,un}:null}
const grp=h=>h>=44||h<=4?2:h<24?0:1;
function merge(people,rows,fix,today){const by={},add=[],P=people.map(p=>({...p,s:[...p.s]}));P.forEach(p=>by[p.ph]=p);let dup=0,skip=0;const un={};
 for(const r of rows){if(r.s[0]<0||r.s[0]>today+120){skip++;continue}const p=by[(fix||{})[r.ph]||r.ph];if(!p){(un[r.ph||r.n]??={ph:r.ph,n:r.n,s:[]}).s.push(r.s);continue}
  const e=p.s[twin(p.s,r.s)];if(e){e!==r.s&&(dup++,p.s[p.s.indexOf(e)]=[e[0],e[1],e[2],e[3]|r.s[3]]);continue}p.s.push(r.s);add.push([p,r.s])}
 P.forEach(p=>p.s.sort((a,b)=>a[0]-b[0]||a[1]-b[1]));return{P,add,dup,skip,un:Object.values(un).sort((a,b)=>b.s.length-a.s.length)}}
const api={readCrews,crews,mates,setNick,readAtan,readEvents,readSchedule,mergeSchedule,since0,before,fill,grp,station:(P,a)=>ID.station(P,a,api),num,date,iso,fd,dow,mon,ml,DY,MF,MN,night,part,SET,LV,TXT,FROM,sum,med,look,order,week,insight,readReport,applyReport,readRows,merge,localDay,sunday,holiday,DAY};
if(typeof module!='undefined')module.exports=api;else root.Lev=api})(typeof window=='undefined'?globalThis:window);
