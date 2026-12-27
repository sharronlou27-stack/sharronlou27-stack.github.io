// Searches real National Gallery of Art records and explains every match.
(function(){
const IRR={women:'woman',men:'man',children:'child',people:'person',wolves:'wolf',knives:'knife',leaves:'leaf',feet:'foot',teeth:'tooth',geese:'goose',mice:'mouse',loaves:'loaf',skies:'sky',oxen:'ox',calves:'calf',lives:'life',shelves:'shelf',scarves:'scarf'};
const norm=w=>IRR[w]||(w.length>4&&w.endsWith('ies')?w.slice(0,-3)+'y':w.length>4&&/(ss|x|ch|sh|z)es$/.test(w)?w.slice(0,-2):w.length>3&&/s$/.test(w)&&!/(ss|us|is)$/.test(w)?w.slice(0,-1):w);
const words=s=>(s.toLowerCase().normalize('NFC').match(/[a-zà-ÿ]+/g)||[]);
const STOP=new Set('a an the of in on at to for with and or is are be it its this that these those my me i you your we us our show find see look give want some something anything someone things thing stuff any all very really more most like about from by as what where when who how why feel feels feeling feelings vibe vibes mood moods art artwork artworks painting paintings picture pictures image images piece pieces work works please make makes made'.split(' '));
const FAMOUS1=['Vincent van Gogh','Claude Monet','Rembrandt van Rijn','Leonardo da Vinci','Johannes Vermeer','Raphael','Auguste Renoir','Edgar Degas','Paul Cezanne','Paul Gauguin','Edouard Manet','Titian','Sandro Botticelli','El Greco','Francisco de Goya','Pablo Picasso','Henri Matisse','Sir Peter Paul Rubens','Joseph Mallord William Turner','Edvard Munch','Mary Cassatt','Albrecht Dürer','Michelangelo','Auguste Rodin','Andy Warhol','Georgia O\'Keeffe','Edward Hopper','Henri de Toulouse-Lautrec','Hieronymus Bosch','Caravaggio'];
const FAMOUS2=['Winslow Homer','John Singer Sargent','Camille Pissarro','Berthe Morisot','Georges Seurat','James McNeill Whistler','Jean-Baptiste-Camille Corot','Thomas Gainsborough','John Constable','Jacques-Louis David','Jean Honoré Fragonard','Henri Rousseau','Amedeo Modigliani','Odilon Redon','Thomas Cole','Thomas Eakins','Gilbert Stuart','Eugène Delacroix','Gustave Courbet','Jean Siméon Chardin','Frans Hals','Pieter de Hooch','Jacob van Ruisdael','Sir Anthony van Dyck','Canaletto','Giovanni Bellini','Tintoretto','Jacopo Tintoretto','Giotto','Fra Angelico','William Blake','Alfred Stieglitz','Alfred Sisley','Edouard Vuillard','Pierre Bonnard','Childe Hassam','George Bellows','Wassily Kandinsky','Paul Klee','Robert Frank','Walker Evans','Gustave Caillebotte','Frederic Edwin Church','Albert Bierstadt','Martin Johnson Heade'];
const FEEL={loneliness:'lonely',alone:'lonely',isolation:'lonely',solitude:'lonely',solitary:'lonely',lonesome:'lonely',calmness:'calm',relaxing:'calm',relaxed:'calm',soothing:'calm',quiet:'calm',joy:'happy',happiness:'happy',joyful:'happy',cheerful:'happy',anger:'angry',rage:'angry',fear:'scary',creepy:'spooky',haunted:'spooky',haunting:'spooky',romance:'romantic',mystery:'mysterious',secret:'mysterious',secrets:'mysterious',power:'powerful',chaos:'chaotic',cosy:'cozy',nostalgia:'nostalgic',memory:'nostalgic',memories:'nostalgic',hope:'hopeful',energy:'energetic',dream:'dreamy',dreams:'dreamy',dreamlike:'dreamy',elegance:'elegant',peace:'peaceful',boredom:'bored',anxiety:'anxious',exhausted:'tired',sleepy:'tired',magic:'magical',innocence:'innocent',minimalist:'minimal',heartbreak:'melancholy',grief:'melancholy',depressed:'melancholy',luxury:'luxurious',friends:'friendship'};
const COLOR=new Set('red orange yellow green blue purple pink brown black white gray grey gold silver crimson scarlet teal turquoise violet lavender'.split(' '));
const SOFT=new Set('deep bright dark light pale soft big small little old young new beautiful pretty open full'.split(' '));
const F1=new Set(FAMOUS1),F2=new Set(FAMOUS2);
let D=[],P=new Map(),REL=null,VOC=null,ready=null;
const T=8,S=4,A=2,X=1; // where a word was found: title, subject, artist, description
async function load(){
  const [c,r]=await Promise.all(['collection.json','related.json'].map(f=>fetch(f+'?v=2').then(x=>{if(!x.ok)throw Error(f);return x.json();})));
  REL=r;
  for(let i=0;i<c.length;i++){
    const [id,uuid,title,artist,date,medium,desc,terms,view,kind]=c[i];
    const hit=new Map(),put=(s,f)=>{for(const w of words(s)){const n=norm(w);hit.set(n,(hit.get(n)||0)|f);}};
    put(title,T);put(terms.join(' '),S);put(artist,A);
    // Skip sentences that say what is absent from the picture.
    const sents=desc.split(title).join(' ').replace(/The artwork ['"“”‘’]*\s*['"“”‘’]*\s*/g,'The artwork ').split(/(?<=[.!?])\s+/).map(x=>x.trim());for(const s of sents)if(!/\b(no|not|without)\b/i.test(s))put(s,X);
    D.push({id,uuid,title,artist,date,medium,desc,terms,view,kind,sents});
    for(const [w,f] of hit){let p=P.get(w);if(!p)P.set(w,p=[]);p.push(i,f);}
    if(i%700===699)await new Promise(q=>setTimeout(q));
  }
  VOC=[...P.keys()].filter(w=>w.length>3);
}
const start=()=>ready||(ready=load().catch(e=>{ready=null;throw e;}));
function related(raw,n){
  if(COLOR.has(n))return [];
  const k0=FEEL[raw]||raw,r=REL.r[k0]||REL.r[n]||[],o=[];
  for(let k=0;k<r.length;k+=2){const w=norm(REL.w[r[k]]);if(w!==n&&P.has(w)&&r[k+1]>=60)o.push([w,r[k+1]/100]);}
  return o;
}
function lev(a,b,max){
  if(Math.abs(a.length-b.length)>max)return 99;
  let p=[...Array(b.length+1).keys()];
  for(let i=1;i<=a.length;i++){const q=[i];let m=i;for(let j=1;j<=b.length;j++){q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));m=Math.min(m,q[j]);}if(m>max)return 99;p=q;}
  return p[b.length];
}
function correct(w){
  if(w.length<4)return null;const max=w.length>6?2:1;let best=null,bs=99,bf=0;
  for(const v of VOC.concat(Object.keys(FEEL))){if(v[0]!==w[0])continue;const d=lev(w,v,max),f=(P.get(v)||[]).length+(FEEL[v]?9:0);if(d<bs||(d===bs&&f>bf)){bs=d;best=v;bf=f;}}
  return bs<=max?best:null;
}
const base=d=>d.artist.replace(/\s*\(.*\)$/,"");
const fame=d=>LOOSE.test(d.artist)?0:F1.has(base(d))?3:F2.has(base(d))?2:/century|unknown|anonymous|artist|school|workshop/i.test(d.artist)?0:1;
const cap=s=>s[0].toUpperCase()+s.slice(1);
function snippet(d,w){
  for(const s of d.sents){
    if(/\b(no|not|without)\b/i.test(s))continue;
    const parts=s.split(/\s+/),at=parts.findIndex(x=>words(x).some(y=>norm(y)===w));
    if(at<0)continue;
    let a=Math.max(0,at-9),b=Math.min(parts.length,at+9);if(a<4)a=0;if(parts.length-b<4)b=parts.length;
    return (a?'…':'')+parts.slice(a,b).join(' ').replace(/[.,;:]$/,'').replace(/["“”]/g,"'")+(b<parts.length?'…':'.');
  }
  return '';
}
const who=d=>d.artist.length>42?'this artist':d.artist;
const LOOSE=/^(workshop|circle|follower|attributed|after|style|imitator|studio|manner|possibly|probably)\b/i;
function fameLine(d,f,y){
  const n=cap(who(d)),up=y<50,at=y<30?'near the top':y<50?'in the upper half':y<74?'in the lower half':'near the bottom';
  if(LOOSE.test(d.artist))return `The artist isn't confirmed${up?'':`, so it sits ${at}, toward Niche`}.`;
  if(f===3)return `${n} is one of the best-known names in the collection${up?`, so it sits ${at}`:''}.`;
  if(f===2)return `${n} is familiar to many museumgoers${up?`, so it sits ${at}`:''}.`;
  if(f===1)return `${n} is a less familiar name${up?'':`, so it sits ${at}, toward Niche`}.`;
  return `The artist isn't identified by name${up?'':`, so it sits ${at}, toward Niche`}.`;
}
const REASON={
  title:(q,d)=>`"${cap(q)}" is in the title, so this is a direct match.`,
  artist:(q,d)=>`You searched for "${q}," and this work is by ${who(d)}.`,
  subject:(q,d,t)=>`The museum files this work under "${t}," which matches your search.`,
  seen:(q,d,s)=>`The title doesn't mention "${q}," but the picture does. The museum describes it this way: "${s}"`,
  near:(q,d,s,w)=>`Nothing here is labeled "${q}." It appears because "${w}" is close in meaning, and the museum's description reads: "${s}"`,
  nearTitle:(q,d,s,w)=>`Nothing here is labeled "${q}." It appears because "${w}" is close in meaning, and that's in the title.`,
  nearSubject:(q,d,s,w)=>`Nothing here is labeled "${q}." It appears because "${w}" is close in meaning, and the museum files this work under that subject.`,
  none:(q)=>`We couldn't connect "${q}" to anything in the collection, so this is a well-known work to start from.`,
};
function search(query){
  const raw=words(query),shown=query.trim();
  let q=raw.filter(w=>!STOP.has(w)&&w.length>1);if(!q.length)q=raw;
  const N=D.length;let fixed=null;
  q=q.map(w=>{const n=norm(w);if(P.has(n)||related(w,n).length)return{w,n};const c=correct(w);if(c){fixed=c;return{w:c,n:c};}return null;}).filter(Boolean);
  const score=new Map();
  q.forEach((t,qi)=>{
    const add=(w,sim,via)=>{const p=P.get(w);if(!p)return;const idf=Math.log(1+N/(p.length/2));
      for(let k=0;k<p.length;k+=2){const f=p[k+1];const v=idf*sim*(SOFT.has(w)?.25:1)*((f&T?(via?1.4:5):0)+(f&S?(via?1.5:2.5):0)+(f&A&&!via?4:0)+(f&X?(via?2.4:1.6):0));if(!v)continue;
        let e=score.get(p[k]);if(!e)score.set(p[k],e={t:{}});const o=e.t[qi];if(!o||v>o.v)e.t[qi]={v,f,w,via,label:t.w};}};
    add(t.n,1,false);for(const [w,s] of related(t.w,t.n))add(w,s*s*.55,true);
  });
  const all=[];
  for(const [i,e] of score){const d=D[i],m=Object.values(e.t),f=fame(d);
    const cover=m.length/q.length;let v=m.reduce((s,x)=>s+x.v,0)*cover*cover;
    if(q.length>1){const ph=q.map(t=>t.n).join(' ');if(norm(ph)&&d.sents.some(s=>words(s).map(norm).join(' ').includes(ph))||words(d.title).map(norm).join(' ').includes(ph))v*=1.9;}
    v*=1+(f*.09)+(d.kind==='Painting'?.25:0)+(d.view?.08:0);
    const best=m.sort((a,b)=>(a.via-b.via)||b.v-a.v)[0];
    const name=!best.via&&(best.f&(T|S|A));all.push({d,v,f,best,name,all:m});}
  all.sort((a,b)=>b.v-a.v);
  const byArtist=all.filter(x=>x.best.f&A&&!x.best.via).length>=3,direct=all.filter(x=>!x.best.via);
  const pool=byArtist||direct.filter(x=>!x.name).length>=8?direct:all;
  const take=(list,n,cap=2)=>{const by={},titles=new Set(),out=[];for(const x of list){const k=x.d.artist,t=x.d.title.toLowerCase();if((by[k]||0)>=cap||titles.has(t))continue;by[k]=(by[k]||0)+1;titles.add(t);out.push(x);if(out.length===n)break;}return out;};
  const names=take(pool.filter(x=>x.name),8,byArtist?6:2),vibes=take(pool.filter(x=>!x.name).sort((a,b)=>(a.best.via-b.best.via)||b.v-a.v),18-names.length>10?12:10);
  let picks=[...names,...vibes];
  if(!picks.length){const seen=new Set();picks=D.filter(d=>d.view&&d.kind==='Painting'&&F1.has(d.artist)&&!seen.has(d.artist)&&seen.add(d.artist)).slice(0,10).map(d=>({d,v:1,f:3,none:true}));}
  const q0=shown.replace(/["“”]/g,'').slice(0,60);
  const nodes=picks.map((x,i)=>{
    const d=x.d;let reason,side=x.name?0:1,loose=0;
    if(x.none){reason=REASON.none(q0);side=i%2;}
    else{const b=x.best,l=b.label;
      if(x.name)reason=b.f&T?REASON.title(l,d):b.f&A?REASON.artist(l,d):REASON.subject(l,d,d.terms.find(t=>words(t).some(y=>norm(y)===b.w))||b.w);
      else if(!b.via)reason=REASON.seen(l,d,snippet(d,b.w));
      else{loose=1;reason=b.f&X&&snippet(d,b.w)?REASON.near(l,d,snippet(d,b.w),b.w):b.f&T?REASON.nearTitle(l,d,'',b.w):REASON.nearSubject(l,d,'',b.w);}
      if(fixed)reason=`Showing results for "${fixed}." `+reason;
      const also=x.all.filter(m=>!m.via&&m.label!==l&&!SOFT.has(m.label)).map(m=>`"${m.label}"`);if(also.length)reason+=` It also matches ${also.join(' and ').replace(/"$/,'."')}`;
}
    return{x,d,reason,side,loose,f:x.f,none:x.none};
  });
  // Place each work: left = by name, right = by vibe (looser matches further right); top = well known.
  const H=[88,70,38,16];
  for(const s of [0,1]){
    const g=nodes.filter(n=>n.side===s).sort((a,b)=>b.f-a.f);
    g.forEach((n,i)=>{n.y=H[n.f]+((i*7)%11-5);n.x=s?(n.loose?76+((i*13)%17):58+((i*13)%16)):12+((i*13)%28);});
    const lo=s?57:9,hi=s?92:42;
    for(let it=0;it<260;it++)for(let a=0;a<g.length;a++)for(let b=a+1;b<g.length;b++){
      const dx=g[b].x-g[a].x,dy=g[b].y-g[a].y,ox=11-Math.abs(dx),oy=21-Math.abs(dy);
      if(ox<=0||oy<=0)continue;
      if(ox/11<oy/21){const m=ox/2*(dx<0?-1:1)*.5;g[a].x-=m;g[b].x+=m;}else{const m=oy/2*(dy<0?-1:1)*.5;g[a].y-=m;g[b].y+=m;}
      for(const n of[g[a],g[b]]){n.x=Math.max(lo,Math.min(hi,n.x));n.y=Math.max(11,Math.min(89,n.y));}
    }
  }
  for(const n of nodes)if(!n.none)n.reason+=' '+fameLine(n.d,n.f,n.y);
  const works=nodes.map(n=>{const d=n.d;return{id:'n'+d.id,img:`https://api.nga.gov/iiif/${d.uuid}/full/!400,400/0/default.jpg`,title:d.title,artist:d.artist,year:d.date,medium:d.medium,
    collection:'National Gallery of Art, Washington D.C.',ngaUrl:`https://www.nga.gov/collection/art-object-page.${d.id}.html`,description:d.desc.split(/(?<=[.!?])\s+/).slice(0,4).join(' '),analysis:'',tags:[...d.terms.map(t=>t.toLowerCase()),...new Set(words(d.desc))],
    spreadX:n.x,spreadY:n.y,focusedX:50,focusedY:50,baseSize:n.f>1?68:62,relevance:.8,quadX:n.x,quadY:n.y};});
  return{works,preset:nodes.map((n,i)=>({id:works[i].id,x:n.x,y:n.y,reason:n.reason,tag:n.none?'A place to start':undefined}))};
}
window.NGASearch={start,search,isReady:()=>!!VOC};
})();
