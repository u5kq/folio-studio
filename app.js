(()=>{const $=id=>document.getElementById(id);let type='design',items=[],selected=null,undo=[],ui=0,project=null,video=null,videoURL=null,drag=null;const paper=$('paper'),toast=$('toast');function say(t){toast.textContent=t;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2100)}function home(){ $('home').classList.remove('hidden');$('editor').classList.add('hidden');recent()}function start(t){type=t;$('editor').classList.toggle('video-mode',t==='video');items=[];selected=null;undo=[];ui=0;project=null;$('home').classList.add('hidden');$('editor').classList.remove('hidden');$('kind').textContent=t.toUpperCase()+' STUDIO';$('name').value='名称未設定のプロジェクト';$('addTools').classList.toggle('hidden',t==='video');$('paper').innerHTML='';if(t==='video')videoEditor();else{paper.innerHTML='<div class="hint" id="hint">左のツールからテキストや画像を追加。<br>自由に配置してデザインしましょう。</div>';size('a4');draw();if(t==='image')say('画像を読み込んで編集を始めましょう')}snapshot()}function size(v){let d={a4:['210/297','A4 · 210 × 297 mm'],a3:['297/420','A3 · 297 × 420 mm'],square:['1/1','正方形 · 1080 px'],story:['9/16','ストーリー · 9:16'],wide:['16/9','16:9 · 横長']}[v]||['210/297','A4'];paper.style.aspectRatio=d[0];$('sizeLabel').textContent=d[1]}function snapshot(){if(type==='video')return;undo=undo.slice(0,ui+1);undo.push(JSON.stringify(items));ui=undo.length-1}function add(kind,extra={}){items.push({id:crypto.randomUUID(),kind,x:12,y:16,text:kind==='text'?'ダブルクリックして編集':'',size:34,color:'#202020',bg:kind==='shape'?'#dce8df':'transparent',opacity:100,...extra});selected=items.at(-1).id;draw();snapshot()}function draw(){paper.querySelectorAll('.obj').forEach(n=>n.remove());const hint=$('hint');if(hint)hint.style.display=items.length?'none':'grid';items.forEach(o=>{let n=document.createElement('div');n.className='obj'+(selected===o.id?' sel':'');n.dataset.id=o.id;n.style.left=o.x+'%';n.style.top=o.y+'%';n.style.fontSize=o.size+'px';n.style.color=o.color;n.style.background=o.bg;n.style.opacity=o.opacity/100;if(o.kind==='image'){let im=new Image();im.src=o.src;im.alt='画像';n.append(im)}else if(o.kind==='shape'){n.style.width='100px';n.style.height='70px'}else n.textContent=o.text;paper.append(n);n.onpointerdown=e=>{e.preventDefault();selected=o.id;let r=paper.getBoundingClientRect();drag={id:o.id,x:e.clientX,y:e.clientY,ox:o.x,oy:o.y,w:r.width,h:r.height};n.setPointerCapture(e.pointerId);props();draw()};n.ondblclick=()=>{if(o.kind==='text'){let v=prompt('テキスト',o.text);if(v!==null){o.text=v;draw();snapshot()}}}});props();layers()}paper.addEventListener('pointermove',e=>{if(!drag)return;let o=items.find(x=>x.id===drag.id);o.x=Math.max(0,Math.min(95,drag.ox+(e.clientX-drag.x)/drag.w*100));o.y=Math.max(0,Math.min(95,drag.oy+(e.clientY-drag.y)/drag.h*100));let n=paper.querySelector('[data-id="'+o.id+'"]');if(n){n.style.left=o.x+'%';n.style.top=o.y+'%'}});paper.addEventListener('pointerup',()=>{if(drag){drag=null;snapshot();draw()}});function props(){let o=items.find(x=>x.id===selected);$('emptyProp').classList.toggle('hidden',!!o);$('props').classList.toggle('hidden',!o);if(!o)return;$('textProp').value=o.text||'';$('fontProp').value=o.size;$('colorProp').value=o.color;$('bgProp').value=o.bg==='transparent'?'#ffffff':o.bg;$('opacityProp').value=o.opacity}function change(fn,record=false){let o=items.find(x=>x.id===selected);if(!o)return;fn(o);draw();if(record)snapshot()}$('textProp').oninput=e=>change(o=>o.text=e.target.value);$('fontProp').oninput=e=>change(o=>o.size=+e.target.value);$('colorProp').oninput=e=>change(o=>o.color=e.target.value);$('bgProp').oninput=e=>change(o=>o.bg=e.target.value);$('opacityProp').oninput=e=>change(o=>o.opacity=+e.target.value);function layers(){$('layers').innerHTML='';[...items].reverse().forEach(o=>{let b=document.createElement('button');b.textContent=o.kind==='text'?'T '+o.text.slice(0,20):o.kind==='image'?'▧ Image':'▢ Shape';b.onclick=()=>{selected=o.id;draw()};$('layers').append(b)})}$('addText').onclick=()=>add('text');$('addShape').onclick=()=>add('shape');$('uploadImage').onchange=e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>add('image',{src:r.result});r.readAsDataURL(f);e.target.value=''};$('remove').onclick=()=>{items=items.filter(o=>o.id!==selected);selected=null;draw();snapshot()};$('undo').onclick=()=>{if(ui>0){items=JSON.parse(undo[--ui]);selected=null;draw()}};$('redo').onclick=()=>{if(ui<undo.length-1){items=JSON.parse(undo[++ui]);selected=null;draw()}};$('size').onchange=e=>size(e.target.value);document.querySelectorAll('[data-bg]').forEach(b=>b.onclick=()=>paper.style.background=b.dataset.bg);$('back').onclick=home;document.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>start(b.dataset.type));$('projectSearch')?.addEventListener('input',recent);$('projectFilter')?.addEventListener('change',recent);$('projectSort')?.addEventListener('change',recent);$('newProject')?.addEventListener('click',()=>start('video'));$('backupProjects')?.addEventListener('click',()=>{let all=readProjects();if(!all.length)return say('バックアップする作品がありません');download(new Blob([JSON.stringify({app:'folio.STUDIO',backupVersion:1,exportedAt:new Date().toISOString(),projects:all},null,2)],{type:'application/json'}),'folio-STUDIO-backup-'+new Date().toISOString().slice(0,10)+'.json');say('バックアップを作成しました')});function data(){return {app:'folio.STUDIO',version:1,type,name:$('name').value,size:$('size').value,background:paper.style.background,items}}function save(){let p=data();p.id=project||crypto.randomUUID();p.updated=Date.now();project=p.id;let a=JSON.parse(localStorage.getItem('folioStudio')||'[]'),i=a.findIndex(x=>x.id===p.id);if(i<0)a.unshift(p);else a[i]=p;localStorage.setItem('folioStudio',JSON.stringify(a));say('この端末に保存しました');recent()}$('save').onclick=save;function readProjects(){try{return JSON.parse(localStorage.getItem('folioStudio')||'[]')}catch{return []}}function writeProjects(a){try{localStorage.setItem('folioStudio',JSON.stringify(a));return true}catch(e){say('保存容量が不足しています。不要な作品を整理してください');return false}}function updateProjectStats(a){if($('projectCount'))$('projectCount').textContent=a.length;if($('videoProjectCount'))$('videoProjectCount').textContent=a.filter(p=>p.type==='video').length;if($('storageUsage')){let bytes=0;try{for(let k=0;k<localStorage.length;k++){let key=localStorage.key(k);bytes+=(key||'').length+(localStorage.getItem(key)||'').length}}catch{}$('storageUsage').textContent=bytes>1048576?(bytes/1048576).toFixed(1)+' MB':Math.max(1,Math.round(bytes/1024))+' KB'}}function recent(){let a=readProjects();let sort=$('projectSort')?.value||'updated';a.sort((x,y)=>sort==='name'?(x.name||'').localeCompare(y.name||'','ja'):sort==='created'?(x.updated||0)-(y.updated||0):(y.updated||0)-(x.updated||0));updateProjectStats(a);let q=($('projectSearch')?.value||'').trim().toLocaleLowerCase();let f=$('projectFilter')?.value||'all';let filtered=a.filter(p=>(f==='all'||p.type===f)&&(!q||(p.name||'').toLocaleLowerCase().includes(q)));$('recent').innerHTML='';if(!a.length){$('recent').innerHTML='<div class="recent-empty"><b>まだプロジェクトはありません</b><span>最初の作品をつくって、ここに保存しましょう。</span><button type="button" data-type="video">動画編集をはじめる ↗</button></div>';return}if(!filtered.length){$('recent').innerHTML='<div class="recent-empty">該当するプロジェクトがありません。検索語や種類を変更してください。</div>';return}filtered.slice(0,30).forEach(p=>{let row=document.createElement('article'),t=document.createElement('span');t.className='recent-type '+(p.type||'');t.textContent=p.type==='video'?'▶':p.type==='image'?'▧':p.type==='print'?'▤':'✳';let d=document.createElement('div'),b=document.createElement('b');b.textContent=p.name||'名称未設定';let s=document.createElement('small');s.textContent=(p.type||'design').toUpperCase()+' · '+new Date(p.updated||Date.now()).toLocaleDateString('ja-JP');d.append(b,s);let actions=document.createElement('div');actions.className='project-card-actions';let open=document.createElement('button');open.textContent='開く';open.onclick=()=>{start(p.type||'design');project=p.id;$('name').value=p.name||'名称未設定';if(p.type==='video'){say('動画ファイルは保存されていません。素材をもう一度読み込んでください。');return}items=p.items||[];$('size').value=p.size||'a4';size($('size').value);paper.style.background=p.background||'#fff';draw();snapshot()};let duplicate=document.createElement('button');duplicate.textContent='複製';duplicate.title='プロジェクトを複製';duplicate.onclick=()=>{let all=readProjects(),copy=JSON.parse(JSON.stringify(p));copy.id=crypto.randomUUID();copy.name=(p.name||'名称未設定')+' のコピー';copy.updated=Date.now();all.unshift(copy);if(writeProjects(all)){recent();say('プロジェクトを複製しました')}};let remove=document.createElement('button');remove.textContent='削除';remove.title='プロジェクトを削除';remove.onclick=()=>{if(!confirm('「'+(p.name||'名称未設定')+'」を削除しますか？'))return;let all=readProjects().filter(x=>x.id!==p.id);if(writeProjects(all)){recent();say('プロジェクトを削除しました')}};actions.append(open,duplicate,remove);row.append(t,d,actions);$('recent').append(row)})}function renderCanvas(){let r=paper.getBoundingClientRect(),c=document.createElement('canvas');c.width=Math.max(1,r.width*3);c.height=Math.max(1,r.height*3);let x=c.getContext('2d');x.fillStyle=getComputedStyle(paper).backgroundColor||'#fff';x.fillRect(0,0,c.width,c.height);let jobs=[];items.forEach(o=>{let px=o.x/100*c.width,py=o.y/100*c.height;x.globalAlpha=o.opacity/100;if(o.kind==='text'){x.fillStyle=o.color;x.font=o.size*3+'px sans-serif';x.fillText(o.text,px,py+o.size*3)}else if(o.kind==='shape'){x.fillStyle=o.bg;x.fillRect(px,py,300,210)}else jobs.push(new Promise(resolve=>{let im=new Image();im.onload=()=>{x.drawImage(im,px,py,Math.min(780,im.width),Math.min(900,im.height));resolve()};im.onerror=resolve;im.src=o.src}))});return Promise.all(jobs).then(()=>c)}$('export').onclick=()=>{if(type==='video')$('exports').innerHTML='<button data-out="video"><b>WebM / MP4*</b><small>ブラウザ対応形式で動画を書き出す</small></button><button data-out="project"><b>folio project</b><small>編集データ</small></button>';else $('exports').innerHTML='<button data-out="png"><b>PNG</b><small>高画質画像</small></button><button data-out="jpg"><b>JPEG</b><small>写真・共有向け</small></button><button data-out="pdf"><b>PDF</b><small>印刷・配布向け</small></button><button data-out="project"><b>folio project</b><small>編集データ</small></button>';$('exportDialog').showModal()};$('closeExport').onclick=()=>$('exportDialog').close();$('exports').onclick=async e=>{let b=e.target.closest('[data-out]');if(!b)return;let k=b.dataset.out;$('exportDialog').close();if(k==='project'){let blob=new Blob([JSON.stringify(data())],{type:'application/json'});download(blob,($('name').value||'folio')+'.folio.json');return}if(type==='video'){videoExport();return}let c=await renderCanvas();if(k==='png'||k==='jpg')c.toBlob(blob=>download(blob,($('name').value||'folio')+'.'+k,k==='png'?'image/png':'image/jpeg'),k==='png'?'image/png':'image/jpeg',.94);else if(k==='pdf'){let w=window.jspdf;if(!w)return say('PDFライブラリの読み込みに失敗しました。PNGで保存してください');let pdf=new w.jsPDF({orientation:c.width>c.height?'landscape':'portrait',unit:'px',format:[c.width,c.height]});pdf.addImage(c.toDataURL('image/jpeg',.95),'JPEG',0,0,c.width,c.height);pdf.save(($('name').value||'folio')+'.pdf')}};function download(blob,name){let u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}function videoEditor(){
 paper.innerHTML = `<div class="video-workspace ve-shell">
  <header class="ve-workspace-head">
   <div class="ve-heading">
    <span class="ve-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M6 6h19l9 9v19H6z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M25 6v9h9" fill="none" stroke="currentColor" stroke-width="2"/><path d="m16 19 11 6-11 6z" fill="#a9bba6"/></svg></span>
    <div><span class="ve-kicker">FOLIO. STUDIO / VIDEO</span><h2>ビデオエディター</h2><p>素材を読み込み、タイムラインで編集。</p></div>
   </div>
   <div class="ve-head-actions"><span class="ve-local-tag"><i></i> LOCAL PROJECT</span><label class="video-import"><span>＋</span> メディアを読み込む<input id="clipFile" type="file" accept="video/*" hidden></label></div>
  </header>

  <div class="ve-studio-grid">
   <aside class="ve-panel ve-media-panel" aria-label="メディア素材">
    <div class="ve-panel-title"><div><span>MEDIA</span><b>素材</b></div><span class="ve-count">01</span></div>
    <div id="mediaEmpty" class="ve-media-empty">
     <div class="ve-empty-symbol">＋</div><b>素材を追加</b><small>動画ファイルを読み込むと<br>ここに表示されます。</small>
     <label class="ve-media-add">ファイルを選択<input id="clipFileEmpty" type="file" accept="video/*" hidden></label>
    </div>
    <div id="mediaLoaded" class="ve-media-loaded hidden">
     <div class="ve-media-thumb"><span>▶</span><small>VIDEO</small></div>
     <div class="ve-media-copy"><b id="mediaName">動画ファイル</b><small id="mediaInfo">—</small></div>
     <span class="ve-media-type">V1</span>
    </div>
    <div class="ve-media-bottom"><span>PROJECT MEDIA</span><span>この端末</span></div>
   </aside>

   <section class="ve-panel ve-viewer-panel" aria-label="プレビュー">
    <div class="ve-panel-title"><div><span>PROGRAM MONITOR</span><b>プレビュー</b></div><span id="viewerResolution" class="ve-resolution">—</span></div>
    <div id="previewArea" class="ve-preview">
     <div class="video-empty">
      <div class="video-empty-icon"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 6h21l11 11v25H8z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M29 6v11h11" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m19 21 13 7-13 7z" fill="currentColor"/></svg></div>
      <b>プレビュー待機中</b><span>左の素材パネルから動画を読み込んでください。</span>
     </div>
     <video id="clip" playsinline preload="metadata" class="hidden"></video>
    </div>
    <div class="ve-transport">
     <div class="ve-transport-buttons">
      <button id="goStart" disabled title="IN位置へ">|◀</button>
      <button id="frameBack" disabled title="1フレーム戻る">◂</button>
      <button id="play" class="transport-play" disabled aria-label="再生">▶</button>
      <button id="frameForward" disabled title="1フレーム進む">▸</button>
      <button id="goEnd" disabled title="OUT位置へ">▶|</button>
      <button id="loopToggle" class="ve-loop-toggle" type="button" aria-pressed="false" title="IN〜OUTをループ再生">↻</button>
      <button id="captureFrame" class="ve-loop-toggle" type="button" disabled title="現在のフレームをPNG保存">▣</button>
     </div>
     <div class="ve-timecode"><strong id="currentTime">00:00</strong><span>/</span><span id="totalTime">00:00</span></div>
    </div>
    <div class="ve-seek-row"><input id="seek" type="range" min="0" max="100" value="0" disabled aria-label="再生位置"><span id="clipDuration">00:00</span></div>
   </section>

   <aside class="ve-panel ve-inspector-panel" aria-label="クリップ設定">
    <div class="ve-panel-title"><div><span>INSPECTOR</span><b>クリップ設定</b></div><span class="ve-inspector-icon">≡</span></div>
    <div class="ve-inspector-content">
     <div class="ve-selected-label"><span class="ve-selected-dot"></span> 選択中の素材</div>
     <b id="clipName" class="ve-inspector-file">動画が未選択です</b>
     <small id="clipMeta" class="ve-inspector-meta">動画を読み込むと情報が表示されます</small>
     <div class="ve-inspector-divider"></div>
     <div class="ve-inspector-section-title">トリミング <span>IN / OUT</span></div>
     <label class="ve-field"><span>開始位置 <i>IN</i></span><div class="ve-number-wrap"><input id="from" type="number" min="0" step="0.1" value="0" disabled><small>秒</small></div></label>
     <button id="markIn" class="ve-mark-button" disabled>現在位置を IN に設定</button>
     <label class="ve-field"><span>終了位置 <i>OUT</i></span><div class="ve-number-wrap"><input id="to" type="number" min="0" step="0.1" value="0" disabled><small>秒</small></div></label>
     <button id="markOut" class="ve-mark-button" disabled>現在位置を OUT に設定</button>
     <button id="resetTrim" class="ve-reset-trim" disabled>トリミング範囲をリセット</button>
     <div class="ve-inspector-divider"></div>
     <div class="ve-inspector-section-title">再生・音声</div>
     <label class="ve-field"><span>再生速度</span><select id="speed" disabled><option value="0.5">0.5×</option><option value="0.75">0.75×</option><option value="1" selected>1.0×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2.0×</option></select></label>
     <label class="ve-field ve-volume-field"><span>音量 <b id="volumeLabel">100%</b></span><input id="volume" type="range" min="0" max="1" step="0.05" value="1" disabled></label>
     <button id="muteToggle" class="ve-mark-button" type="button" disabled aria-pressed="false">音声をミュート</button>
    </div>
   </aside>

   <section class="ve-panel ve-timeline-panel" aria-label="タイムライン">
    <div class="ve-timeline-head">
     <div class="ve-timeline-title"><span>TIMELINE</span><b>タイムライン</b><small>V1 · A1</small></div>
     <div class="ve-timeline-tools"><span class="ve-range-duration">選択範囲 <b id="trimDuration">00:00</b></span><label>ズーム <input id="timelineZoom" type="range" min="50" max="200" step="25" value="100"></label><b id="timelineZoomValue">100%</b></div>
    </div>
    <div id="timelineViewport" class="ve-timeline-viewport">
     <div id="timelineCanvas" class="ve-timeline-canvas">
      <div id="timelineRuler" class="ve-ruler"><span>00:00</span></div>
      <div class="ve-track-row">
       <div class="ve-track-label"><b>V1</b><small>VIDEO</small></div>
       <div id="timelineTrack" class="ve-track-body">
        <div id="timelineEmpty" class="ve-track-empty">動画を読み込むと、ここにクリップが表示されます。</div>
        <div id="timelineClip" class="ve-video-clip hidden"><div id="timelineRange" class="ve-selected-range"></div><span id="timelineName">動画クリップ</span><button id="trimStartHandle" class="ve-trim-handle ve-trim-start" data-edge="start" aria-label="開始位置を調整"></button><button id="trimEndHandle" class="ve-trim-handle ve-trim-end" data-edge="end" aria-label="終了位置を調整"></button></div>
        <div id="timelinePlayhead" class="ve-playhead"></div>
       </div>
      </div>
      <div class="ve-track-row">
       <div class="ve-track-label"><b>A1</b><small>AUDIO</small></div>
       <div class="ve-track-body ve-audio-body"><div id="audioClip" class="ve-audio-clip hidden"><span>≋</span> 元動画の音声（映像と連動）</div></div>
      </div>
     </div>
    </div>
    <div class="ve-timeline-foot"><span>クリップをクリックして再生位置を移動 · IN / OUT ハンドルをドラッグして範囲を調整</span><span>NON-DESTRUCTIVE TRIM</span></div>
    <div class="ve-shortcuts"><span><kbd>Space</kbd> 再生 / 停止</span><span><kbd>I</kbd> IN設定</span><span><kbd>O</kbd> OUT設定</span><span><kbd>←</kbd><kbd>→</kbd> 1フレーム移動</span><span><kbd>Shift</kbd> + 矢印 1秒移動</span></div>
   </section>
  </div>

  <footer class="ve-workspace-footer"><span>1本の動画を編集するシンプルなタイムラインです。素材ファイルはこの端末内で処理されます。</span><button id="videoExportNow" disabled>動画を書き出す <span>↗</span></button></footer>
  <div class="video-progress hidden" id="exportProgress"><div class="progress-copy"><b>書き出し中...</b><span id="exportProgressText">準備しています</span></div><div class="progress-track"><span id="exportProgressBar"></span></div></div>
 </div>`;

 const clip = $('clip');
 const fmt = value => {
  const s = Math.max(0, Number.isFinite(value) ? value : 0);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.floor(s % 60);
  return h ? String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0') : String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0');
 };
 const duration = () => video && Number.isFinite(video.duration) ? video.duration : 0;
 const trimStart = () => Math.max(0, Number($('from').value) || 0);
 const trimEnd = () => duration() ? Math.min(duration(), Number($('to').value) || duration()) : 0;
 const setEnabled = on => ['play','seek','from','to','volume','speed','videoExportNow','goStart','goEnd','frameBack','frameForward','markIn','markOut','resetTrim','loopToggle','captureFrame','muteToggle'].forEach(id => { $(id).disabled = !on; });

 function applyZoom(){
  const viewport = $('timelineViewport');
  const canvas = $('timelineCanvas');
  if(!viewport || !canvas) return;
  const zoom = Number($('timelineZoom').value) || 100;
  canvas.style.width = Math.max(320, viewport.clientWidth * zoom / 100) + 'px';
  $('timelineZoomValue').textContent = zoom + '%';
 }
 function renderRuler(){
  const ruler = $('timelineRuler'), d = duration();
  ruler.innerHTML = '';
  if(!d) return;
  const count = 6;
  for(let i=0;i<=count;i++){
   const tick = document.createElement('span');
   tick.className = 've-ruler-tick';
   tick.style.left = (i/count*100) + '%';
   tick.textContent = fmt(d*i/count);
   ruler.append(tick);
  }
 }
 function syncTime(){
  if(!video) return;
  $('currentTime').textContent = fmt(video.currentTime);
  $('seek').value = video.currentTime;
  $('play').textContent = video.paused ? '▶' : 'Ⅱ';
  const d = duration();
  if(d) $('timelinePlayhead').style.left = (video.currentTime/d*100) + '%';
  if(!video.paused && video.currentTime >= trimEnd() - 0.025){
   video.pause();
   video.currentTime = trimEnd();
  }
 }
 function syncTrim(){
  const d = duration();
  if(!d) return;
  const a = Math.max(0, Math.min(d, trimStart()));
  const b = Math.max(a, Math.min(d, trimEnd()));
  $('from').max = d;
  $('to').max = d;
  $('trimDuration').textContent = fmt(b-a);
  $('timelineRange').style.left = (a/d*100) + '%';
  $('timelineRange').style.width = ((b-a)/d*100) + '%';
  $('trimStartHandle').style.left = (a/d*100) + '%';
  $('trimEndHandle').style.left = (b/d*100) + '%';
  if(video && (video.currentTime<a || video.currentTime>b)) video.currentTime = a;
  syncTime();
 }
 function renderMedia(file){
  $('mediaEmpty').classList.add('hidden');
  $('mediaLoaded').classList.remove('hidden');
  $('mediaName').textContent = file.name;
  $('mediaInfo').textContent = (file.size/1024/1024).toFixed(1) + ' MB · ' + (file.type || 'VIDEO');
  $('clipName').textContent = file.name;
  $('clipMeta').textContent = (file.size/1024/1024).toFixed(1) + ' MB · ' + (file.type || 'VIDEO');
  $('timelineName').textContent = file.name;
  $('timelineEmpty').classList.add('hidden');
  $('timelineClip').classList.remove('hidden');
  $('audioClip').classList.remove('hidden');
 }
 function loadFile(file){
  if(!file) return;
  if(!file.type.startsWith('video/') && !/\.(mp4|mov|webm|m4v|ogv)$/i.test(file.name)){
   say('動画ファイルを選択してください'); return;
  }
  if(videoURL) URL.revokeObjectURL(videoURL);
  videoURL = URL.createObjectURL(file);
  video = clip;
  clip.pause();
  clip.classList.remove('hidden');
  $('previewArea').classList.add('has-video');
  clip.src = videoURL;
  clip.volume = 1;
  clip.playbackRate = 1;
  $('volume').value = 1;
  $('volumeLabel').textContent = '100%';
  $('speed').value = '1';
  $('exportProgress').classList.add('hidden');
  renderMedia(file);
  clip.onloadedmetadata = () => {
   const d = duration();
   if(!d) return say('動画の長さを取得できませんでした');
   $('from').value = '0';
   $('to').value = d;
   $('seek').min = 0;
   $('seek').max = d;
   $('seek').value = 0;
   clip.currentTime = 0;
   $('totalTime').textContent = fmt(d);
   $('clipDuration').textContent = fmt(d);
   $('viewerResolution').textContent = clip.videoWidth + ' × ' + clip.videoHeight;
   setEnabled(true);
   applyZoom();
   renderRuler();
   syncTrim();
   syncTime();
   say('動画を読み込みました');
  };
  clip.onerror = () => say('この動画形式をブラウザで読み込めませんでした');
  clip.load();
 }
 $('clipFile').onchange = e => { loadFile(e.target.files[0]); e.target.value = ''; };
 $('clipFileEmpty').onchange = e => { loadFile(e.target.files[0]); e.target.value = ''; };
 $('play').onclick = () => {
  if(!video) return;
  if(video.paused){
   if(video.currentTime < trimStart() || video.currentTime >= trimEnd()) video.currentTime = trimStart();
   video.play().catch(() => say('この動画を再生できませんでした'));
  } else video.pause();
 };
 $('goStart').onclick = () => { if(video) video.currentTime = trimStart(); };
 $('goEnd').onclick = () => { if(video) video.currentTime = Math.max(trimStart(), trimEnd() - 0.03); };
 $('frameBack').onclick = () => { if(video) video.currentTime = Math.max(trimStart(), video.currentTime - 1/30); };
 $('frameForward').onclick = () => { if(video) video.currentTime = Math.min(trimEnd(), video.currentTime + 1/30); };
 $('seek').oninput = e => { if(video) video.currentTime = Math.max(trimStart(), Math.min(trimEnd(), Number(e.target.value))); };
 $('volume').oninput = e => {
  if(video){ video.volume = Number(e.target.value); $('volumeLabel').textContent = Math.round(video.volume*100) + '%'; }
 };
 $('speed').onchange = e => { if(video) video.playbackRate = Number(e.target.value); };
 $('muteToggle').onclick = () => {
  if(!video) return;
  video.muted = !video.muted;
  $('muteToggle').textContent = video.muted ? '音声ミュートを解除' : '音声をミュート';
  $('muteToggle').classList.toggle('is-active', video.muted);
  $('muteToggle').setAttribute('aria-pressed', String(video.muted));
  say(video.muted ? 'プレビュー音声をミュートしました' : 'プレビュー音声を有効にしました');
 };
 $('captureFrame').onclick = () => {
  if(!video || !video.videoWidth) return say('動画を読み込んでください');
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth; canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video,0,0,canvas.width,canvas.height);
  canvas.toBlob(blob => { if(blob) download(blob, ($('name').value || 'folio-frame') + '-' + fmt(video.currentTime).replace(/:/g,'-') + '.png'); else say('このフレームを保存できませんでした'); }, 'image/png');
 };

 $('from').onchange = () => {
  if(!video) return;
  const a = Math.max(0, Math.min(duration(), Number($('from').value) || 0));
  $('from').value = a;
  if(a >= trimEnd()) $('to').value = Math.min(duration(), a + Math.min(0.1, duration()));
  syncTrim();
 };
 $('to').onchange = () => {
  if(!video) return;
  const b = Math.max(0, Math.min(duration(), Number($('to').value) || duration()));
  $('to').value = b;
  if(b <= trimStart()) $('from').value = Math.max(0, b - Math.min(0.1, duration()));
  syncTrim();
 };
 $('markIn').onclick = () => {
  if(!video) return;
  const at = Math.min(video.currentTime, Math.max(0, trimEnd() - Math.min(0.1,duration())));
  $('from').value = at.toFixed(1);
  syncTrim();
 };
 $('markOut').onclick = () => {
  if(!video) return;
  const at = Math.max(trimStart() + Math.min(0.1,duration()), video.currentTime);
  $('to').value = Math.min(duration(),at).toFixed(1);
  syncTrim();
 };
 $('resetTrim').onclick = () => {
  if(!video) return;
  $('from').value = 0;
  $('to').value = duration();
  syncTrim();
 };
 $('timelineZoom').oninput = applyZoom;
 const track = $('timelineTrack');
 let timelineDrag = null;
 let loopEnabled = false;
 const fps = 30;
 function eventPercent(e){
  const rect = track.getBoundingClientRect();
  return Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
 }
 function updateTrimFromPointer(e){
  if(!video || !timelineDrag) return;
  const d = duration(), t = eventPercent(e)*d;
  const gap = Math.min(0.1, Math.max(0.01,d/1000));
  if(timelineDrag === 'start'){
   $('from').value = Math.max(0, Math.min(t, trimEnd()-gap)).toFixed(1);
  } else {
   $('to').value = Math.min(d, Math.max(t, trimStart()+gap)).toFixed(1);
  }
  syncTrim();
 }
 track.addEventListener('pointerdown', e => {
  if(!video) return;
  const handle = e.target.closest('[data-edge]');
  if(handle){
   timelineDrag = handle.dataset.edge;
   e.preventDefault();
   track.setPointerCapture(e.pointerId);
   updateTrimFromPointer(e);
   return;
  }
  const t = eventPercent(e)*duration();
  video.currentTime = Math.max(trimStart(), Math.min(trimEnd(),t));
 });
 track.addEventListener('pointermove', e => { if(timelineDrag) updateTrimFromPointer(e); });
 const stopTimelineDrag = () => { timelineDrag = null; };
 track.addEventListener('pointerup', stopTimelineDrag);
 track.addEventListener('pointercancel', stopTimelineDrag);
 clip.ontimeupdate = () => {
  if(loopEnabled && clip.currentTime >= trimEnd() - 0.025){
   clip.currentTime = trimStart();
   if(clip.paused) clip.play().catch(()=>{});
  }
  syncTime();
 };
 $('loopToggle').onclick = () => {
  loopEnabled = !loopEnabled;
  $('loopToggle').classList.toggle('is-active',loopEnabled);
  $('loopToggle').setAttribute('aria-pressed',String(loopEnabled));
  say(loopEnabled ? 'IN〜OUTのループ再生を有効にしました' : 'ループ再生を解除しました');
 };
 document.onkeydown = e => {
  if(!video || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = e.target && e.target.tagName;
  if(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable) return;
  if(e.code === 'Space'){
   e.preventDefault();
   if(video.paused){ if(video.currentTime < trimStart() || video.currentTime >= trimEnd()) video.currentTime=trimStart(); video.play().catch(()=>{}); }
   else video.pause();
  } else if(e.key.toLowerCase() === 'i'){
   e.preventDefault();
   $('from').value=Math.min(video.currentTime,Math.max(0,trimEnd()-0.1)).toFixed(1);
   syncTrim();
  } else if(e.key.toLowerCase() === 'o'){
   e.preventDefault();
   $('to').value=Math.min(duration(),Math.max(trimStart()+0.1,video.currentTime)).toFixed(1);
   syncTrim();
  } else if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){
   e.preventDefault();
   const step=e.shiftKey?1:1/fps;
   video.currentTime=Math.max(trimStart(),Math.min(trimEnd(),video.currentTime+(e.key==='ArrowRight'?step:-step)));
  } else if(e.key.toLowerCase() === 'm'){
   e.preventDefault(); $('muteToggle').click();
  } else if(e.key === 'Home'){
   e.preventDefault(); video.currentTime=trimStart();
  } else if(e.key === 'End'){
   e.preventDefault(); video.currentTime=Math.max(trimStart(),trimEnd()-1/fps);
  }
 };
 clip.onpause = () => { $('play').textContent = '▶'; };
 clip.onplay = () => { $('play').textContent = 'Ⅱ'; };
 $('videoExportNow').onclick = () => {
  if(videoExport()) $('exportProgress').classList.remove('hidden');
 };
 video = null;
 setEnabled(false);
 applyZoom();
}
function videoExport(){
 if(!video)return say('先に動画を読み込んでください');
 let start=+$('from').value||0,end=Math.min(video.duration,+$('to').value||video.duration);
 if(end<=start)return say('終了位置は開始位置より後にしてください');
 const capture=video.captureStream?video.captureStream():video.mozCaptureStream?video.mozCaptureStream():null;
 if(!capture||!window.MediaRecorder)return say('このブラウザでは動画の書き出しに対応していません。PC版ブラウザをお試しください');
 let mime=['video/mp4;codecs=avc1','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(x=>MediaRecorder.isTypeSupported(x));
 if(!mime)return say('このブラウザで利用できる書き出し形式がありません');
 let rec;try{rec=new MediaRecorder(capture,{mimeType:mime})}catch{return say('動画書き出しを開始できませんでした')}
 let chunks=[],done=false;
 const progress=()=>{let p=Math.max(0,Math.min(100,(video.currentTime-start)/(end-start)*100));$('exportProgressBar').style.width=p+'%';$('exportProgressText').textContent=Math.round(p)+'%'};
 const finish=()=>{if(done)return;done=true;video.pause();try{rec.stop()}catch{}};
 rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
 rec.onerror=()=>{finish();say('書き出し中にエラーが発生しました')};
 rec.onstop=()=>{if(!chunks.length){$('exportProgress').classList.add('hidden');return say('動画データを作成できませんでした')};let ext=mime.includes('mp4')?'mp4':'webm';download(new Blob(chunks,{type:mime}),($('name').value||'folio-video')+'.'+ext);$('exportProgressBar').style.width='100%';$('exportProgressText').textContent='完了';say('動画を書き出しました')};
 video.pause();video.currentTime=start;
 const begin=()=>{try{rec.start(250);video.play().then(()=>say('動画を書き出しています')).catch(()=>{finish();say('動画の再生を開始できませんでした')})}catch{finish();say('書き出しを開始できませんでした')}};
 if(Math.abs(video.currentTime-start)<.05)begin();else video.addEventListener('seeked',function once(){video.removeEventListener('seeked',once);begin()},{once:true});
 const stopAtEnd=()=>{progress();if(video.currentTime>=end-.03)finish()};
 video.addEventListener('timeupdate',stopAtEnd);
 const oldStop=rec.onstop;rec.onstop=()=>{video.removeEventListener('timeupdate',stopAtEnd);oldStop()};
 $('exportProgressBar').style.width='0%';$('exportProgressText').textContent='準備しています';
 return true
}
$('projectFile').onchange=e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{try{let p=JSON.parse(r.result),a=readProjects(),incoming=Array.isArray(p.projects)?p.projects:[p];if(p.app!=='folio.STUDIO'||!incoming.length||incoming.some(x=>x.app!=='folio.STUDIO'))throw 0;let added=0;incoming.forEach(x=>{let item=JSON.parse(JSON.stringify(x));item.id=crypto.randomUUID();item.updated=Date.now();a.unshift(item);added++});if(writeProjects(a)){recent();say(added+'件のプロジェクトを読み込みました')}}catch{say('folio.STUDIOのプロジェクトファイルではないか、形式が正しくありません')}};r.readAsText(f);e.target.value=''};recent()})();