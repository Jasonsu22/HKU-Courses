const pptxgen=require('pptxgenjs'),path=require('path'),fs=require('fs');
const [,,layoutFile,projDir,outFile,notesFile]=process.argv;
const NOTES=notesFile?JSON.parse(fs.readFileSync(notesFile)):[];
const L=JSON.parse(fs.readFileSync(layoutFile));
const pres=new pptxgen();
pres.defineLayout({name:'HKU169',width:13.333,height:7.5});pres.layout='HKU169';
pres.title='Closing the Multi-hop Recall Gap in RAG with Lightweight Entity Bridging';
pres.author='Jason (Su Chuanzhou)';pres.subject='COMP7607 Group A';
const I=px=>px/72;
L.forEach((items,si)=>{
  const s=pres.addSlide(); s.background={color:'FFFFFF'};
  if(NOTES[si])s.addNotes(NOTES[si]);
  const order=[...items.map((it,k)=>[it,k]).filter(([it])=>it.t!=='text'),...items.map((it,k)=>[it,k]).filter(([it])=>it.t==='text')];
  order.forEach(([it,k])=>{
    const name=`s${si+1}-${it.t}-${k}`;
    if(it.t==='rect'){
      const o={x:I(it.x),y:I(it.y),w:I(it.w),h:I(it.h),objectName:name,
        fill:it.fill?{color:it.fill}:{type:'none'},
        line:it.line?{color:it.line,width:it.lineW*0.75*1.333,dashType:it.dash?'dash':'solid'}:{type:'none'}};
      let shape=pres.ShapeType.rect;
      if(it.ellipse)shape=pres.ShapeType.ellipse;
      else if(it.radius>0){shape=pres.ShapeType.roundRect;o.rectRadius=I(it.radius)}
      s.addShape(shape,o);
    } else if(it.t==='img'){
      const o={path:path.join(projDir,it.src),x:I(it.x),y:I(it.y),w:I(it.w),h:I(it.h),objectName:name,altText:path.basename(it.src,path.extname(it.src)).replace(/-/g,' ')};
      if(it.fit==='cover')o.sizing={type:'cover',w:I(it.w),h:I(it.h)};
      s.addImage(o);
    } else {
      const runs=[];
      it.runs.forEach(r=>{
        if(r.br){if(runs.length)runs[runs.length-1].options.breakLine=true;return}
        runs.push({text:r.text,options:{fontFace:'Arial',fontSize:r.size,bold:r.bold,italic:r.italic,color:r.color,...(r.cs?{charSpacing:r.cs}:{})}});
      });
      const single=it.lines<=1&&!it.runs.some(r=>r.br);
      let w=it.w,x=it.x;
      if(single&&it.align==='left')w=Math.max(it.w,it.textW*1.12+4);
      if(!single)w=Math.min(it.w*1.03,960-it.x);
      const o={x:I(x),y:I(it.y),w:I(w),h:I(Math.max(it.h,4)),margin:0,align:it.align,valign:it.valign,
        wrap:!single,isTextBox:true,objectName:name,fit:'none'};
      if(it.lh)o.lineSpacingMultiple=+(it.lh/1.15).toFixed(3);
      s.addText(runs,o);
    }
  });
});
pres.writeFile({fileName:outFile}).then(f=>console.log('wrote',f));
