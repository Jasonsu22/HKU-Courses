(function(){
const BLOCK=new Set(['block','flex','list-item','grid','table']);
const rgba=s=>{const m=s.match(/[\d.]+/g);if(!m)return null;return {r:+m[0],g:+m[1],b:+m[2],a:m[3]===undefined?1:+m[3]}};
const hex=c=>[c.r,c.g,c.b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
const blend=(c,bg,a)=>({r:c.r*a+bg.r*(1-a),g:c.g*a+bg.g*(1-a),b:c.b*a+bg.b*(1-a)});
function bgOf(e){for(;e;e=e.parentElement){const c=rgba(getComputedStyle(e).backgroundColor);if(c&&c.a>0)return c}return {r:255,g:255,b:255}}
function opOf(e){let o=1;for(;e;e=e.parentElement)o*=+getComputedStyle(e).opacity;return o}
function hasBlockDesc(e){for(const d of e.querySelectorAll('*')){if(d.tagName==='BR')continue;if(BLOCK.has(getComputedStyle(d).display))return true}return false}
const out=[];
document.querySelectorAll('.slide').forEach((sl,si)=>{
  const R=sl.getBoundingClientRect(); const items=[]; const done=new Set();
  const rel=r=>({x:r.left-R.left,y:r.top-R.top,w:r.width,h:r.height});
  sl.querySelectorAll('*').forEach(el=>{
    const cs=getComputedStyle(el); if(cs.display==='none')return;
    const r=rel(el.getBoundingClientRect());
    if(el.tagName==='IMG'){items.push({t:'img',src:el.getAttribute('src'),...r,fit:cs.objectFit,nw:el.naturalWidth,nh:el.naturalHeight});return}
    const bg=rgba(cs.backgroundColor), bw=parseFloat(cs.borderTopWidth), bs=cs.borderTopStyle;
    const hasLine=bw>0&&bs!=='none';
    if((bg&&bg.a>0)||hasLine){
      const rad=cs.borderTopLeftRadius;
      items.push({t:'rect',...r,fill:bg&&bg.a>0?hex(blend(bg,bgOf(el.parentElement),bg.a)):null,
        line:hasLine?hex(rgba(cs.borderTopColor)):null,lineW:hasLine?bw:0,dash:bs==='dashed',
        ellipse:rad.endsWith('%')&&parseFloat(rad)>=50,radius:rad.endsWith('%')?0:parseFloat(rad)});
    }
    const blw=parseFloat(cs.borderLeftWidth);
    if(!hasLine&&blw>0&&cs.borderLeftStyle!=='none'){const lc=rgba(cs.borderLeftColor);
      items.push({t:'rect',x:r.x,y:r.y,w:blw,h:r.h,fill:hex(blend(lc,bgOf(el),lc.a)),line:null,lineW:0,dash:false,ellipse:false,radius:0})}
    // text block?
    if([...done].some(d=>d.contains(el)))return;
    if(!el.textContent.trim()||hasBlockDesc(el))return;
    done.add(el);
    const runs=[]; let atStart=true;
    const walk=n=>{
      if(n.nodeType===3){let t=n.data.replace(/[ \t\n\r]+/g,' ');if(atStart)t=t.replace(/^ /,'');if(!t)return;
        const p=n.parentElement,ps=getComputedStyle(p);if(ps.textTransform==='uppercase')t=t.toUpperCase();
        const fs=parseFloat(ps.fontSize);const col=blend(rgba(ps.color),bgOf(p),opOf(p)*rgba(ps.color).a);
        runs.push({text:t,size:fs,bold:+ps.fontWeight>=600||ps.fontWeight==='bold',italic:ps.fontStyle==='italic',color:hex(col),
          cs:ps.letterSpacing==='normal'?0:parseFloat(ps.letterSpacing)});atStart=/ $/.test(t);return}
      if(n.tagName==='BR'){if(runs.length&&runs[runs.length-1].text)runs[runs.length-1].text=runs[runs.length-1].text.replace(/ $/,'');runs.push({br:true});atStart=true;return}
      n.childNodes.forEach(walk);
      const mr=parseFloat(getComputedStyle(n).marginRight);
      if(n!==el&&mr>0){const fs2=parseFloat(getComputedStyle(n.parentElement).fontSize);const k=Math.max(1,Math.round(mr/(fs2*0.278)));
        const last=runs[runs.length-1];runs.push({...last,text:'\u00a0'.repeat(k),bold:false,cs:0});atStart=true}};
    el.childNodes.forEach(walk);
    if(runs.length&&runs[runs.length-1].text)runs[runs.length-1].text=runs[runs.length-1].text.replace(/ $/,'');
    const pl=parseFloat(cs.paddingLeft)+parseFloat(cs.borderLeftWidth),pr=parseFloat(cs.paddingRight)+parseFloat(cs.borderRightWidth),
          pt=parseFloat(cs.paddingTop)+parseFloat(cs.borderTopWidth),pb=parseFloat(cs.paddingBottom)+parseFloat(cs.borderBottomWidth);
    const range=document.createRange();range.selectNodeContents(el);
    const tops=new Set([...range.getClientRects()].filter(q=>q.width>0).map(q=>Math.round(q.top)));
    const tr=range.getBoundingClientRect();
    const fs=parseFloat(cs.fontSize);const lh=cs.lineHeight==='normal'?null:parseFloat(cs.lineHeight);
    let align=cs.textAlign==='center'?'center':cs.textAlign==='right'?'right':'left', valign='top';
    if(cs.display==='flex'){if(cs.justifyContent==='center')align='center';if(cs.alignItems==='center')valign='middle'}
    items.push({t:'text',x:r.x+pl,y:r.y+pt,w:r.w-pl-pr,h:r.h-pt-pb,lines:tops.size,textW:tr.width,align,valign,lh:lh?lh/fs:null,runs});
  });
  out.push(items);
});
document.getElementById('out').textContent=JSON.stringify(out);
})();
