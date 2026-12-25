/* Pocket Museum stores all workspace data in this browser. No server is required. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
  const kinds = ['vase','camera','shell','teapot','key','book','clock','pencil'];
  const colors = ['#e8c8aa','#cbd8ce','#ead0bb','#ced9c2','#e8d8ac','#cbd7bd','#e9c9b4','#d5d0df'];
  const starter = [
    ['vase','Ripple vase','Ceramics','A small vessel with a rippling glaze. Its uneven lines celebrate the touch of the maker.'],
    ['camera','Pocket camera','Photography','A compact camera that invites us to notice the moments we might otherwise forget.'],
    ['shell','Scallop shell','Natural history','A fan of delicate ridges, shaped by the quiet geometry of growth.'],
    ['teapot','Sage teapot','Ceramics','A familiar companion to slow mornings and conversations around the table.'],
    ['key','Brass key','Everyday objects','An old key with an unknown door. Its worn edges carry the memory of many turns.'],
    ['book','Clothbound book','Paper & ink','A cloth-covered volume whose soft spine suggests a well-loved read.'],
    ['clock','Bedside clock','Everyday objects','A little mechanical clock that makes the passing of time audible.'],
    ['pencil','Yellow pencil','Paper & ink','A humble tool for first drafts, sketches and ideas still taking shape.']
  ].map(([kind,name,category,story],i)=>({id:'sample-'+i,kind,name,category,story,color:colors[i],sample:true}));
  const initial = () => ({version:1,objects:starter.map(o=>({...o})),exhibits:[{id:'first',title:'The art of the everyday',description:'An exhibition of small things with stories worth noticing.',items:['sample-0','sample-1','sample-2']}],active:'first'});
  const key = 'pocket-museum-workspace-v1';
  let data = initial(), storageOK = true, page = 'gallery', search = '', category = 'All categories', toastTimer;
  try { const raw = localStorage.getItem(key); if(raw) data = validate(JSON.parse(raw)); } catch(e) { storageOK = false; }
  function save(){
    try {localStorage.setItem(key,JSON.stringify(data)); storageOK=true;} catch(e){storageOK=false; notify('Storage is full or unavailable. Export a backup to keep your work.');}
    const status = $('.sidebar-bottom small'); if(status) status.textContent = storageOK ? 'Saved on this device' : 'Export to keep changes';
  }
  function validate(raw){
    if(!raw || raw.version!==1 || !Array.isArray(raw.objects) || !Array.isArray(raw.exhibits) || !raw.exhibits.length || raw.objects.length>300 || raw.exhibits.length>100) throw Error('Invalid workspace');
    const safeId = x => typeof x==='string' && /^[a-zA-Z0-9_-]{1,100}$/.test(x);
    const str = (x,n) => typeof x==='string' ? x.slice(0,n) : '';
    const seen = new Set();
    const objects = raw.objects.map(o=>{
      if(!o || !safeId(o.id) || seen.has(o.id) || !kinds.includes(o.kind) || !str(o.name,100).trim()) throw Error('Invalid object');
      seen.add(o.id);
      return {id:o.id,kind:o.kind,name:str(o.name,100),category:str(o.category,60)||'Everyday objects',story:str(o.story,1500),color:colors.includes(o.color)?o.color:colors[kinds.indexOf(o.kind)],sample:o.sample===true,photo:typeof o.photo==='string' && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(o.photo) && o.photo.length<1500000 ? o.photo : ''};
    });
    const exSeen = new Set();
    const exhibits = raw.exhibits.map(e=>{
      if(!e || !safeId(e.id) || exSeen.has(e.id) || !Array.isArray(e.items)) throw Error('Invalid exhibit');
      exSeen.add(e.id);
      return {id:e.id,title:str(e.title,100)||'Untitled exhibit',description:str(e.description,1500),items:[...new Set(e.items.filter(id=>seen.has(id)))]};
    });
    return {version:1,objects,exhibits,active:exSeen.has(raw.active)?raw.active:exhibits[0].id};
  }
  const current = () => data.exhibits.find(e=>e.id===data.active) || data.exhibits[0];
  const find = id => data.objects.find(o=>o.id===id);
  const icons = {
    gallery:'<path d="M3 10 12 3l9 7M5 10v10h14V10M9 20v-7h6v7"/>',
    collection:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
    studio:'<path d="M4 20h16M6 17l2-6 8-8 4 4-8 8-6 2ZM14 5l4 4"/>',
    print:'<path d="M7 8V3h10v5M7 16H4V9h16v7h-3M7 13h10v8H7zM16 11h2"/>',
    arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    label:'<path d="M3 5h11l7 7-9 9-9-9z"/><circle cx="8" cy="10" r="1.5"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||''}</svg>`;
  const navItems = [['gallery','Gallery'],['collection','Collection'],['studio','Exhibit studio'],['print','Print desk']];
  function notify(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3000);}
  function go(next){if(!navItems.some(([id])=>id===next)) next='gallery'; if(location.hash.slice(1)!==next) location.hash=next; else render(next);}
  function artwork(o, prefix){
    if(o.photo && /^data:image\/(png|jpeg|webp);base64,/.test(o.photo)) return `<img class="photo-art" src="${o.photo}" alt="Photo of ${esc(o.name)}">`;
    return MuseumArt.card(o.kind,prefix,o.color);
  }
  function cards(objects){
    return `<div class="cards">${objects.map((o,i)=>`<article class="object-card">
      <button class="art-button" data-action="detail" data-id="${o.id}" aria-label="View ${esc(o.name)}">${artwork(o,'card'+i)}</button>
      <div class="card-body"><span class="card-num">OBJECT / ${String(data.objects.indexOf(o)+1).padStart(3,'0')}</span>
      <h3><button class="title-button" data-action="detail" data-id="${o.id}">${esc(o.name)}</button></h3>
      <span class="tag">${esc(o.category)}</span></div></article>`).join('')}</div>`;
  }
  function gallery(){
    return `<section class="hero"><div class="hero-copy"><span class="eyebrow">THE CURATOR’S WORKSPACE</span>
      <h1>Your museum of<br>little things.</h1>
      <p>Give everyday objects a story, arrange a collection, and create an exhibition of your own.</p>
      <div class="hero-actions"><button class="btn primary" data-go="studio">Open exhibit studio ${icon('arrow')}</button>
      <button class="btn secondary" data-go="collection">Explore collection</button></div></div>
      <div class="hero-visual">${MuseumArt.hero()}</div></section>
      <section class="section"><div class="section-head"><div><span class="section-kicker">FROM THE COLLECTION</span>
      <h2>Cabinet of curiosities</h2><p>A few objects to start your exhibition.</p></div>
      <button class="text-link" data-go="collection">View all ${icon('arrow')}</button></div>
      ${data.objects.length ? cards(data.objects.slice(0,4)) : '<div class="empty">Your collection is empty. Add an object in Collection.</div>'}</section>
      <div class="feature-strip"><span class="feature-icon">${icon('label')}</span><div><strong>Every object has a story</strong>
      <p>Add your own photos and notes, then print museum-ready labels.</p></div>
      <button class="text-link" data-action="new-object">Add an object ${icon('arrow')}</button></div>`;
  }
  function collection(){
    const cats = [...new Set(data.objects.map(o=>o.category))].sort();
    return `<div class="page-header"><span class="section-kicker">OBJECT ARCHIVE</span><h1 class="page-title">Collection</h1>
      <p class="lead">Browse the cabinet or add an object from your own world.</p></div>
      <div class="toolbar"><input id="search" type="search" aria-label="Search collection" placeholder="Search objects or stories…" value="${esc(search)}">
      <select id="category" aria-label="Filter by category">${['All categories',...cats].map(c=>`<option ${c===category?'selected':''}>${esc(c)}</option>`).join('')}</select>
      <button class="btn primary" data-action="new-object">${icon('plus')} Add object</button></div><div id="results"></div>`;
  }
  function results(){
    const node=$('#results'); if(!node)return;
    const q=search.toLowerCase().trim();
    const filtered=data.objects.filter(o=>(category==='All categories'||o.category===category)&&[o.name,o.category,o.story].join(' ').toLowerCase().includes(q));
    node.innerHTML=filtered.length ? `<p class="result-count">${filtered.length} object${filtered.length===1?'':'s'}</p>${cards(filtered)}` : '<div class="empty"><h2>No objects found</h2><p>Try another search or add a new object.</p></div>';
  }
  function studio(){
    const e=current();
    return `<div class="page-header"><span class="section-kicker">CURATOR’S DESK</span><h1 class="page-title">Exhibit studio</h1>
      <p class="lead">Compose a sequence of objects and write the story that connects them.</p></div>
      <div class="toolbar"><label for="ex-select">Exhibit</label><select id="ex-select">${data.exhibits.map(x=>`<option value="${x.id}" ${x.id===e.id?'selected':''}>${esc(x.title)}</option>`).join('')}</select>
      <button class="btn" data-action="new-exhibit">${icon('plus')} New exhibit</button></div>
      <div class="studio-grid"><section class="panel"><h2>Exhibit details</h2>
      <label class="field"><span class="field-label">TITLE</span><input id="ex-title" maxlength="100" value="${esc(e.title)}"></label>
      <label class="field"><span class="field-label">CURATOR’S NOTE</span><textarea id="ex-description" rows="4" maxlength="1500" placeholder="What connects these objects?">${esc(e.description)}</textarea></label>
      <h2>Objects in this exhibit <span class="count-pill">${e.items.length}</span></h2>
      ${e.items.length ? e.items.map((id,i)=>{const o=find(id);return `<div class="list-item"><div class="mini-art">${artwork(o,'ex'+i)}</div><div class="item-name"><strong>${esc(o.name)}</strong><small>Label ${i+1}</small></div>
      <div class="item-actions"><button class="icon-btn" data-action="up" data-id="${id}" aria-label="Move ${esc(o.name)} up" ${i===0?'disabled':''}>↑</button>
      <button class="icon-btn" data-action="down" data-id="${id}" aria-label="Move ${esc(o.name)} down" ${i===e.items.length-1?'disabled':''}>↓</button>
      <button class="icon-btn" data-action="remove" data-id="${id}" aria-label="Remove ${esc(o.name)}">×</button></div></div>`}).join('') : '<p class="lead">Choose objects from the cabinet to begin.</p>'}
      <div class="actions"><button class="btn primary" data-go="print">${icon('print')} Open print desk</button>
      <button class="btn danger small" data-action="delete-exhibit" ${data.exhibits.length===1?'disabled':''}>Delete exhibit</button></div></section>
      <section class="panel"><h2>Object cabinet</h2><p class="lead">Add objects to the current exhibit.</p>
      ${data.objects.map((o,i)=>`<div class="list-item"><div class="mini-art">${artwork(o,'pick'+i)}</div><div class="item-name"><strong>${esc(o.name)}</strong><small>${esc(o.category)}</small></div>
      <button class="icon-btn" data-action="add" data-id="${o.id}" aria-label="Add ${esc(o.name)}" ${e.items.includes(o.id)?'disabled':''}>${e.items.includes(o.id)?'✓':'+'}</button></div>`).join('')}
      <div class="actions"><button class="btn" data-action="new-object">${icon('plus')} Add custom object</button></div></section></div>
      ${backupBar()}`;
  }
  function backupBar(){return `<div class="feature-strip no-print"><span class="feature-icon">${icon('label')}</span><div><strong>Workspace backup</strong><p>Move your collection and exhibits between devices.</p></div>
    <button class="btn small" data-action="export">Export JSON</button><button class="btn small" data-action="import">Import JSON</button></div>`;}
  function printDesk(){
    const e=current();
    return `<div class="page-header no-print"><span class="section-kicker">PUBLISHING</span><h1 class="page-title">Print desk</h1>
      <p class="lead">Preview a set of cut-out labels for the current exhibit.</p></div>
      <div class="toolbar no-print"><button class="btn primary" data-action="print" ${e.items.length?'':'disabled'}>${icon('print')} Print labels / PDF</button>
      <button class="btn" data-go="studio">Back to studio</button></div>
      <section class="print-sheet"><span class="meta-label">POCKET MUSEUM · EXHIBITION</span><h2>${esc(e.title)}</h2><p>${esc(e.description)}</p>
      <div class="print-labels">${e.items.map((id,i)=>{const o=find(id);return `<article class="print-label"><span class="card-num">CATALOGUE / ${String(i+1).padStart(2,'0')}</span><h3>${esc(o.name)}</h3><span class="meta-label">${esc(o.category)}</span><p>${esc(o.story)}</p></article>`}).join('')}</div>
      ${e.items.length?'':'<p class="lead">Add objects in the exhibit studio to generate labels.</p>'}</section>`;
  }
  function render(next=location.hash.slice(1)){
    page=navItems.some(([id])=>id===next)?next:'gallery';
    $('#nav').innerHTML=navItems.map(([id,label])=>`<button class="nav-item ${page===id?'active':''}" data-go="${id}" ${page===id?'aria-current="page"':''}>${icon(id)}${label}${id==='collection'?'<span class="nav-count">'+data.objects.length+'</span>':''}</button>`).join('');
    $('#crumb').textContent=navItems.find(([id])=>id===page)[1];
    $('#main').innerHTML=({gallery,collection,studio,print:printDesk})[page]();
    if(page==='collection')results();
  }
  function detail(id){
    const o=find(id);if(!o)return;
    const included=current().items.includes(id);
    const d=$('#detail');d.innerHTML=`<div class="dialog-art">${artwork(o,'detail')}</div><div class="dialog-body">
      <div class="dialog-top"><span class="section-kicker">${esc(o.category)}</span><button class="icon-btn" data-action="close" aria-label="Close">${icon('close')}</button></div>
      <h2 id="detail-title">${esc(o.name)}</h2><p>${esc(o.story)}</p><div class="actions">
      <button class="btn primary" data-action="add" data-id="${id}" ${included?'disabled':''}>${included?'In current exhibit':'Add to current exhibit'}</button>
      ${o.sample?'':`<button class="btn" data-action="edit-object" data-id="${id}">Edit object</button>`}</div></div>`;
    if(!d.open)d.showModal();
  }
  let photoDraft='';
  function objectForm(id){
    const o=id?find(id):null;photoDraft=o?.photo||'';
    const d=$('#detail');d.innerHTML=`<div class="dialog-body"><div class="dialog-top"><span class="section-kicker">OBJECT CABINET</span>
      <button class="icon-btn" data-action="close" aria-label="Close">${icon('close')}</button></div>
      <h2 id="detail-title">${o?'Edit object':'Add an object'}</h2>
      <form id="object-form" data-id="${o?.id||''}">
      <label class="field"><span class="field-label">OBJECT NAME</span><input name="name" required maxlength="100" value="${esc(o?.name||'')}"></label>
      <label class="field"><span class="field-label">CATEGORY</span><input name="category" required maxlength="60" value="${esc(o?.category||'Everyday objects')}"></label>
      <label class="field"><span class="field-label">OBJECT STORY</span><textarea name="story" rows="3" maxlength="1500" placeholder="Where did it come from? Why does it matter?">${esc(o?.story||'')}</textarea></label>
      <label class="field"><span class="field-label">ILLUSTRATION STYLE</span><select name="kind">${kinds.map(k=>`<option value="${k}" ${o?.kind===k?'selected':''}>${k[0].toUpperCase()+k.slice(1)}</option>`).join('')}</select></label>
      <label class="field"><span class="field-label">PHOTO (OPTIONAL)</span><input id="photo-input" type="file" accept="image/png,image/jpeg,image/webp"></label>
      <div id="photo-status" class="lead">${photoDraft?'Photo attached':'Illustration will be used without a photo.'}</div>
      <div class="actions"><button class="btn primary" type="submit">Save object</button>
      <button class="btn" type="button" data-action="clear-photo">Use illustration</button>
      ${o?`<button class="btn danger" type="button" data-action="delete-object" data-id="${o.id}">Delete</button>`:''}</div></form></div>`;
    if(!d.open)d.showModal();
  }
  async function photoFrom(file){
    if(!file || !['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Choose a PNG, JPEG or WebP image.');
    const bitmap=await createImageBitmap(file);
    const scale=Math.min(1,800/Math.max(bitmap.width,bitmap.height));
    const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
    return canvas.toDataURL('image/jpeg',.78);
  }
  function download(){
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob), a=document.createElement('a');a.href=url;a.download='pocket-museum-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  document.addEventListener('click',ev=>{
    const el=ev.target.closest('[data-go],[data-action]');if(!el)return;
    if(el.dataset.go){go(el.dataset.go);return;}
    const a=el.dataset.action,id=el.dataset.id,e=current(),d=$('#detail');
    if(a==='detail'){detail(id);return;}
    if(a==='close'){d.close();return;}
    if(a==='new-object'){objectForm();return;}
    if(a==='edit-object'){objectForm(id);return;}
    if(a==='clear-photo'){photoDraft='';$('#photo-status').textContent='Illustration will be used.';$('#photo-input').value='';return;}
    if(a==='add'){
      if(find(id)&&!e.items.includes(id))e.items.push(id);
      save();if(d.open)d.close();render(page);notify('Added to current exhibit');return;
    }
    if(a==='remove'){e.items=e.items.filter(x=>x!==id);save();render(page);notify('Object removed from exhibit');return;}
    if(a==='up'||a==='down'){const i=e.items.indexOf(id),j=i+(a==='up'?-1:1);if(i>=0&&j>=0&&j<e.items.length){[e.items[i],e.items[j]]=[e.items[j],e.items[i]];save();render(page);}return;}
    if(a==='new-exhibit'){const x={id:uid(),title:'Untitled exhibit',description:'',items:[]};data.exhibits.push(x);data.active=x.id;save();render('studio');$('#ex-title').focus();$('#ex-title').select();return;}
    if(a==='delete-exhibit'&&data.exhibits.length>1&&confirm('Delete this exhibit? Its objects will remain in the collection.')){data.exhibits=data.exhibits.filter(x=>x.id!==e.id);data.active=data.exhibits[0].id;save();render(page);return;}
    if(a==='delete-object'&&confirm('Delete this object from the collection and all exhibits?')){data.objects=data.objects.filter(x=>x.id!==id);data.exhibits.forEach(x=>x.items=x.items.filter(v=>v!==id));save();d.close();render(page);return;}
    if(a==='export'){download();return;}
    if(a==='import'){$('#import').click();return;}
    if(a==='print'){window.print();return;}
  });
  document.addEventListener('input',ev=>{
    const el=ev.target;
    if(el.id==='search'){search=el.value;results();}
    if(el.id==='ex-title'){current().title=el.value;save();const opt=$('#ex-select option:checked');if(opt)opt.textContent=el.value||'Untitled exhibit';}
    if(el.id==='ex-description'){current().description=el.value;save();}
  });
  document.addEventListener('change',async ev=>{
    const el=ev.target;
    if(el.id==='category'){category=el.value;results();}
    if(el.id==='ex-select'){data.active=el.value;save();render(page);}
    if(el.id==='photo-input'&&el.files[0]){
      const status=$('#photo-status');status.textContent='Preparing photo…';const submit=$('#object-form button[type=submit]');submit.disabled=true;
      try{photoDraft=await photoFrom(el.files[0]);status.textContent='Photo attached';}catch(err){status.textContent=err.message||'Unable to read photo.';}finally{submit.disabled=false;}
    }
    if(el.id==='import'&&el.files[0]){
      try{const file=el.files[0];if(file.size>30_000_000)throw Error('Backup is too large');const incoming=validate(JSON.parse(await file.text()));
        if(confirm('Replace this workspace with the imported backup?')){data=incoming;save();search='';category='All categories';go('studio');notify('Workspace imported');}
      }catch(err){notify('Could not import: '+err.message);}finally{el.value='';}
    }
  });
  document.addEventListener('submit',ev=>{
    if(ev.target.id!=='object-form')return;ev.preventDefault();
    const f=new FormData(ev.target),id=ev.target.dataset.id,kind=String(f.get('kind'));
    const name=String(f.get('name')).trim(),category=String(f.get('category')).trim();if(!name||!category)return;
    const o={id:id||uid(),name,category,story:String(f.get('story')).trim(),kind,color:colors[kinds.indexOf(kind)],photo:photoDraft,sample:false};
    if(id){const i=data.objects.findIndex(x=>x.id===id);if(i>=0)data.objects[i]=o;}else data.objects.push(o);
    save();$('#detail').close();render(page);notify('Object saved');
  });
  window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
  render();
})();
