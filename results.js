const picks=[]
const rankImages=Array.from({length:4},()=>new Image())
const ranks=[
 ['Грей','Ладно, где тут словарь?','Удивлённый Адам'],
 ['В теме','Уже можно выходить из ридонли.','Адам с ухмылкой'],
 ['Шаришь','Ларп отменяется.','Адам подмигивает'],
 ['Олд','Я ещё на Lookism это читал.','Адам в короне']
]
async function getPortrait(tier){
 const img=rankImages[tier]
 if(!img.src)await new Promise((ok,fail)=>{
  const script=document.createElement('script')
  script.onload=ok;script.onerror=fail
  script.src='rank'+tier+'.js'
  document.head.append(script)
 })
 await img.decode()
 return img
}
function drawPoster(canvas,img,tier,points,marks,url){
 const x=canvas.getContext('2d')
 const [name,quote]=ranks[tier]
 function rect(color,...args){x.fillStyle=color;x.fillRect(...args)}
 function label(str,font,left,base,color='black',align='left',max=1080){
  x.font=font;x.fillStyle=color;x.textAlign=align;x.fillText(str,left,base,max)
 }
 rect('white',0,0,1080,1350)
 rect('black',0,0,1080,104)
 label('✳', '68px Arial',42,77,'white')
 label('LOOKSQUIZ','54px O',120,74,'white')
 label('ТЕСТ НА ГРЕЯ','32px M',1034,65,'white','right')
 x.save()
 x.beginPath();x.rect(0,104,1080,915);x.clip()
 x.translate(540,554)
 for(let i=0;i<176;i++){
  x.rotate(Math.PI/88)
  const tip=290+125*Math.abs(Math.sin(i*17.84))
  x.beginPath();x.moveTo(tip,0);x.lineTo(800,-(4+i%9));x.lineTo(800,1);x.fillStyle=i%4?'#111':'#888';x.fill()
 }
 x.restore()
 x.globalCompositeOperation='multiply'
 x.drawImage(img,96,118,888,888)
 x.globalCompositeOperation='source-over'
 x.save();x.translate(540,940);x.rotate(-.05)
 rect('black',-610,-103,1220,230)
 x.transform(1,0,-.1,1,0,0)
 label(name.toUpperCase(),'203px O',-470,85,'white','left',636)
 label(points+'/10','108px O',472,63,'white','right',277)
 x.restore()
 rect('black',0,1319,1080,31)
 label(quote,'42px M',50,1160,'black','left',url?754:968)
 for(let i=0;i<10;i++){
  const left=52+i*69
  rect('black',left,1204,56,56)
  if(!marks[i])rect('white',left+3,1207,50,50)
  label(marks[i]?'✓':'×','bold 36px Arial',left+28,1245,marks[i]?'white':'black','center')
 }
 if(url){
  const qr=qrcode(0,'M');qr.addData(url);qr.make()
  const count=qr.getModuleCount(),size=Math.floor(232/(count+8))
  const left=930-Math.floor(count*size/2),top=1184-Math.floor(count*size/2)
  for(let i=0;i<count;i++)for(let j=0;j<count;j++)if(qr.isDark(i,j))rect('black',left+j*size,top+i*size,size,size)
 }else label('✳','136px Arial',936,1260,'black','center')
}
function result(){
 // Count one share intent per result, including the direct Telegram shortcut.
 let shared=false
 function shareIntent(){
  if(shared)return
  shared=true
  trackGoal('share_click')
 }
 active=false;stopClock()
 const points=score,previous=best
 best=Math.max(best,points);record();try{localStorage.looksBest=best}catch{}
 const tier=points===10?3:points>=8?2:points>=5?1:0
 const [rank,quote,alt]=ranks[tier]
 const link=/^https?:$/.test(location.protocol)?location.href.split('#')[0]+'#'+round.join('-'):''
 const msg='Тест на грея • '+rank+' — '+points+'/10. '+(points===10?'Повторишь?':'Сколько возьмёшь на тех же вопросах?')
 const marks=picks.map(v=>v===1)
 const mistakes=round.map((id,i)=>marks[i]?'':'<article><b>'+bank[id][0]+'</b><p>Твой ответ — '+bank[id][picks[i]]+'</p><p>Верно — '+bank[id][1]+'</p><p>'+bank[id][5]+'</p></article>').join('')
 const fileName='LooksQuiz-'+points+'-10.png'
 stage.innerHTML='<section class="summary"><div class="print"><canvas id="poster" width="1080" height="1350" role="img" aria-label="'+alt+' • '+rank+' '+points+' из 10"></canvas></div><div class="recap"><div class="tag">'+(points>previous?'Новый рекорд':'Тест на грея')+'</div><h1>'+rank+'</h1><p>'+quote+'</p><div class="tally">Верно <b>'+points+' из 10</b></div><div class="marks">'+marks.map((m,i)=>'<span style="--step:'+i+'" class="'+(m?'hit':'miss')+'">'+(m?'✓':'×')+'</span>').join('')+'</div>'+primary('Поделиться','go')+'<div class="tools"><button id="save">↓ Скачать PNG</button><button id="again">↻ Ещё раз</button></div>'+(mistakes?'<button id="review">Разобрать ошибки ('+(10-points)+') ↗</button>':'')+'<div id="shareNote" role="status"></div></div></section>'
 window.scrollTo(0,0)
 const canvas=$('poster'),share=$('go'),save=$('save')
 share.disabled=save.disabled=true
 const stats=topics.map(topic=>{
  const indexes=round.map((id,i)=>topic.ids.includes(id)?i:-1).filter(i=>i>=0)
  return {topic,total:indexes.length,hits:indexes.filter(i=>marks[i]).length}
 }).filter(t=>t.total)
 const breakdown=document.createElement('div')
 breakdown.className='breakdown'
 breakdown.innerHTML=stats.map(({topic,total,hits})=>'<div>'+topic.name+'<meter min="0" max="'+total+'" value="'+hits+'" aria-label="'+topic.name+'"></meter><b>'+hits+'/'+total+'</b></div>').join('')
 const weak=stats.filter(t=>t.hits<t.total).sort((a,b)=>a.hits/a.total-b.hits/b.total)[0]
 const practice=document.createElement('button')
 practice.textContent=weak?'Подтянуть тему «'+weak.topic.name+'» →':'Сыграть микс →'
 practice.onclick=()=>train(weak?.topic)
 breakdown.append(practice)
 $('shareNote').after(breakdown)
 breakdown.insertAdjacentHTML('afterend','<a class="toRate" href="https://facerate.ru/?utm_source=looksquiz&amp;utm_medium=result" target="_blank" rel="noopener">Разбор лица по фото на FaceRate ↗</a>')
 $('again').onclick=()=>start()
 if(mistakes)$('review').onclick=()=>{popup('<h2>Разбор</h2>'+mistakes);modal.scrollTop=0}
 const tg=link?'https://t.me/share/url?url='+encodeURIComponent(link)+'&text='+encodeURIComponent(msg):''
 if(tg){
  const telegram=document.createElement('a')
  telegram.onclick=shareIntent
  telegram.href=tg;telegram.target='_blank';telegram.rel='noopener'
  telegram.textContent='Вызвать друга в Telegram ↗'
  telegram.className='challenge'
  $('shareNote').append(telegram)
 }
 Promise.all([getPortrait(tier).catch(async()=>{await portrait.decode();return portrait}),document.fonts.load('54px O','LOOKSQUIZ'),document.fonts.load('203px O',rank.toUpperCase()),document.fonts.load('42px M',quote)]).then(([img])=>{
  if(!canvas.isConnected)return
  drawPoster(canvas,img,tier,points,marks,link)
  canvas.toBlob(blob=>{
   if(!canvas.isConnected||!blob)return
   const file=new File([blob],fileName,{type:'image/png'})
   share.disabled=save.disabled=false
   function download(){
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fileName;a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   }
   function options(){
    popup('<h2>Поделиться</h2><p>'+msg+'</p>'+primary('Скачать PNG','getCard')+(tg?'<p><a target="_blank" rel="noopener" href="'+tg+'">Отправить ссылку в Telegram ↗</a></p><p>На карточке есть QR-код на те же вопросы.</p>':'<p>Отправь скачанную карточку в чат. Ссылка на раунд появится после публикации сайта.</p>'))
    $('getCard').onclick=download
   }
   save.onclick=download
   share.onclick=async()=>{
    shareIntent()
    try{
     if(navigator.share&&navigator.canShare?.({files:[file]})){
      await navigator.share({files:[file],text:msg+(link?' '+link:'')})
      return
     }
    }catch(err){if(err.name==='AbortError')return}
    options()
   }
  },'image/png')
 }).catch(()=>{if(canvas.isConnected)$('shareNote').textContent='Не удалось собрать карточку. Проверь загрузку изображений и шрифтов.'})
}


