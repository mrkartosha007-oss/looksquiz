const bank=[
['«На фотке вдвоём он тебя могает». Кто лучше вышел?','Он','Я','Оба одинаково','Речь вообще про фотографа','Могать — затмевать кого-то внешностью. Здесь сравнили вас на одном фото.'],
['На разборе провели линию от внутреннего уголка глаза к внешнему. Что меряют?','Canthal tilt','Расстояние между зрачками','Высоту верхнего века','Наклон брови','Canthal tilt — наклон этой линии относительно горизонтали.'],
['Что из этого обычно относят к софтмаксингу?','Подобрать стрижку','Сделать ринопластику','Поставить имплант подбородка','Изменить форму скул хирургически','К софтмаксингу относят уход, укладку и другие изменения без операций.'],
['fWHR — что на что делят?','Ширину лица на высоту его верхней части','Высоту лица на ширину скул','Ширину челюсти на ширину скул','Расстояние между зрачками на ширину лица','В числителе — ширина по скулам. Точки для замера высоты зависят от методики.'],
['Где на сайде искать гониальный угол?','На сгибе нижней челюсти под ухом','Между носом и верхней губой','На переходе от лба к носу','Между подбородком и шеей','Это угол между телом нижней челюсти и её ветвью.'],
['«Раньше ставили MTN, сейчас HTN». На сколько основных тиров поднялся?','На один','На два','Остался в том же тире','Опустился на один','После mid tier normie сразу идёт high tier normie.'],
['«Он красивый, значит и характер у него хороший». Как называется этот эффект?','Эффект ореола','Эффект якоря','Эффект первого шага','Эффект узнавания','Halo effect — когда одна черта влияет на общее впечатление о человеке.'],
['«Лицо не видно, но фрейм хороший». Что успели разглядеть?','Телосложение','Профиль','Линию роста волос','Посадку глаз','По фрейму часто сравнивают ширину плеч и пропорции корпуса.'],
['«Теперь у окна, без верхнего света». Что хотят проверить?','Насколько рельеф зависит от теней','Есть ли на фото широкоугольное искажение','Как выглядит профиль','На какой высоте стояла камера','Верхний свет даёт тени под скулами. В рассеянном свете они могут почти исчезнуть.'],
['«По лицу плюс-минус равны, справа фреймом могает». За счёт чего?','Плеч и пропорций корпуса','Более широкой челюсти','Выраженных скул','Более высокого роста при тех же пропорциях','Если сравнивают именно рост, обычно говорят heightmog. Фрейм — про сложение.'],
['В зеркале нос выглядит меньше, чем на селфи в упор. Что первым делом поменять?','Отодвинуть камеру','Снизить резкость','Отзеркалить фото','Сменить фон','Чем ближе камера, тем крупнее на снимке выглядят черты, которые к ней ближе.'],
['Хочешь сравнить два фото с разницей в год. Как снять второе?','Повторить свет, ракурс и дистанцию','Оставить только тот же фон','Повторить только выражение лица','Снять на тот же телефон с любого расстояния','Свет меняет тени, а ракурс и дистанция — пропорции на снимке.'],
['Под фотками за 2023 и 2026 пишут «вот это асценд». О чём речь?','За эти годы он заметно преобразился','Его оценили выше друга в кадре','Он научился ловить один удачный ракурс','Он поднялся в рейтинге форума','Асценд — заметное улучшение внешности. По самому слову не понять, что именно поменялось.'],
['«Фронт видел, кинь сайд». Какую фотку отправишь?','В профиль','Анфас с другого расстояния','В три четверти','В полный рост','Фронт — вид спереди. Сайд — сбоку.'],
['«У первого PSL выше, но второй мне больше заходит». Что у второго выше для автора?','Апил','Тир по той же шкале','fWHR','Оценка профиля','Апил — насколько человек цепляет в целом. Тут личный вкус расходится с оценкой по шкале.'],
['Внешний уголок глаза выше внутреннего. Какой тильт?','Положительный','Отрицательный','Нейтральный','По фронту не определить','Смотрят от внутреннего уголка к внешнему. Важно, чтобы голова не была наклонена.'],
['«Длинный фильтрум». О каком участке лица речь?','Между носом и верхней губой','Между нижней губой и подбородком','Между бровями','Между носом и внутренним уголком глаза','Фильтрум — вертикальный желобок над верхней губой.'],
['С какой стороны поставить свет, чтобы одна скула дала резкую тень?','Сбоку, без рассеивателя','Прямо за камерой','Равномерно с двух сторон','Спереди через большой рассеиватель','Жёсткий боковой свет подчёркивает рельеф на одной стороне лица.'],
['В тир-листе Looks-Max кто идёт сразу после HTN?','Chadlite','Chad','MTN','True Adam','В этой таблице порядок такой — HTN, Chadlite, Chad, True Adam.'],
['«Я просто на всех фотках плохо получаюсь». Ответили «коуп». Как это понять?','Думают, что он себя утешает','Просят другое фото','Согласны с ним','Подозревают ретушь','Коупом называют удобное для себя объяснение. Прав ли комментатор — отдельный вопрос.'],
['«Я грей, объясните, что такое CL». Что он говорит о себе?','Недавно в теме','Давно делает разборы','Не согласен с оценкой','Ставит всем низкие тиры','В чате грей — новичок. CL, кстати, сокращение от Chadlite.'],
['Вчера спрашивал, что такое PSL. Сегодня пишет, что три года делал разборы на .org. Почему ему ответили «ларп»?','Похоже, выдаёт себя за знатока','Слишком низко всех оценивает','Фоткается только с одного ракурса','У него мало сообщений','Ларпить — играть роль. Здесь не поверили в его стаж.'],
['На двух фото разница в минуту. Чуть сменил свет и ракурс — скулы как будто другие. Как это назовут?','Фрауд','Асценд','Ларп','Коуп','Фрауд здесь — когда весь эффект держится на том, как сделан кадр.'],
['Откуда на .org взялось слово «грей»?','От цвета ника новичков','От серого фона на фото','От названия среднего тира','От цвета закрытых тредов','Согласно форумному словарю, грей — участник с числом сообщений меньше 500. В чатах так называют новичков вообще.'],
['Написал разбор на три экрана. В ответ одно «DNR». Что тебе сказали?','Не читал','Без оценки','Нет разницы','Нужны ещё фото','Did not read. До аргументов дело не дошло.'],
['Под фоткой оставили «mirin the frame». Как это звучит по-русски?','«Хорошо сложен»','«Покажи в полный рост»','«Тут ракурс решает»','«А какой рост?»','Mirin — от admiring. Автору понравилось телосложение.'],
['«Фронт HTN, сайд MTN». Какой ракурс оценили выше?','Анфас','В профиль','Оба одинаково','Нужен балл PSL','HTN на ступень выше MTN. Здесь выше оценили вид спереди.'],
['«До CL чуть не дотягивает». Что такое CL?','Chadlite','Chad','Low Chad','High HTN','CL сокращают от Chadlite. В большинстве таких разборов это тир между HTN и Chad.'],
['Какая цепочка идёт от низкого тира к высокому?','LTN → MTN → HTN → CL','LTN → HTN → MTN → CL','MTN → LTN → HTN → CL','LTN → MTN → CL → HTN','Сначала low, mid и high tier normie. Дальше Chadlite.'],
['Один поставил 5 PSL, другой — 5/10. Они точно согласны?','Не факт, шкалы могут отличаться','Да, пятёрка всегда посередине','Да, если оба видели один снимок','Да, PSL всегда из десяти','На .org часто используют PSL до 8. Даже границы тиров в разных тредах расходятся.'],
['В этой таблице MTN — 4, HTN — 5, Chad — 7. Кто на шестёрке?','Chadlite','True Adam','High MTN','Low HTN','В этой версии PSL между HTN и Chad стоит Chadlite. Это одна из форумных таблиц.'],
['Откуда взялись буквы PSL?','PUAHate, SlutHate, Lookism','Profile, Symmetry, Looks','Proportion, Structure, Length','Photo, Side, Lighting','В форумном словаре PSL расшифровывают через названия трёх площадок.'],
['«Ростом он меня могает, по лицу ничья». Кто выше?','Тот, о ком пишут','Сам автор реплики','Они одного роста','Сравнили только лица','Могать можно по одному признаку. Здесь автор прямо признаёт преимущество другого в росте.'],
['«В ридонли с зимы, сегодня первый пост». Что он делал до этого?','Читал молча','Писал под другим ником','Модерировал форум','Не заходил с зимы','Read-only буквально значит «только чтение». По числу постов не всегда поймёшь, давно ли человек в теме.'],
['«Он между ЛТН и ХТН». Какой основной тир пропустили?','МТН','Чадлайт','Чад','Тру Адам','У normie три основные ступени. Между low и high стоит mid.'],
['В комментах спорят, low HTN он или high MTN. В чём сошлись?','Он на границе двух тиров','Оба поставили HTN','Оба поставили MTN','Его оценили в CL','Low HTN — нижняя часть HTN, high MTN — верхняя часть соседнего тира.'],
['В одной ветке тебе дали CL, в другой — чадлайт. Кто оценил выше?','Тир один и тот же','Тот, кто написал CL','Тот, кто написал чадлайт','Нужно знать рост','CL и чадлайт — две записи одного названия, Chadlite.'],
['Пишут «минус тир на сайде». Если анфас CL, что поставили в профиль по таблице Looks-Max?','HTN','MTN','Chad','LTN','От Chadlite на одну ступень вниз — HTN.'],
['«Из LTN сразу в HTN». Сколько переходов вверх по основным тирам?','Два','Один','Три','Ни одного','LTN → MTN → HTN. В цепочке три названия и два перехода.'],
['Внешний уголок глаза ниже внутреннего. Что напишут в разборе?','Отрицательный тильт','Положительный тильт','Нулевой тильт','Высокий fWHR','Линия от носа к виску идёт вниз. Знак угла описывает направление.'],
['На фото линия между уголками глаза горизонтальна. Какой тильт при ровном положении головы?','Нейтральный','Положительный','Отрицательный','Зависит от цвета глаз','Угол к горизонтали равен нулю. Это называют нейтральным тильтом.'],
['На одном кадре голова завалена к плечу. Как сравнить тильт с другим кадром?','Сначала выровнять положение головы','Сравнить с краем фото как есть','Поднять контраст','Отзеркалить фото','Наклон головы меняет угол относительно края кадра. Для сравнения нужна общая горизонталь.']
]
const topics=[
 {key:'slang',name:'Сленг',hint:'Грей, ларп, фрауд и коуп',ids:[0,2,6,7,9,12,19,20,21,23,24,25,32,33]},
 {key:'tiers',name:'Тиры PSL',hint:'От LTN до True Adam',ids:[5,14,18,26,27,28,29,30,31,34,35,36,37,38]},
 {key:'tilt',name:'Лицо и ракурсы',hint:'Тильт, профиль и свет',ids:[1,3,4,8,10,11,13,15,16,17,22,39,40,41]}
]
let training
const $=id=>document.getElementById(id),stage=$('stage'),modal=$('modal')
let round=[],score=0,n=0,active=false,locked=false,audio,sound=true,best=0
try{best=Number(localStorage.looksBest)||0}catch{}
function record(){$('best').textContent=best+' / 10'}
record()
const pic='<div class="art"><canvas role="slider" aria-label="True Adam. Поворот стрелками, Home — анфас" aria-valuemin="0" aria-valuemax="360" aria-valuenow="0" tabindex="0"></canvas><button class="spin" title="Повернуть модель или вернуть анфас">↶ &nbsp; TRUE ADAM &nbsp; / &nbsp; 360° &nbsp; ↷</button></div>'
const primary=(label,id='go')=>'<button class="primary" id="'+id+'">'+label+' <strong>→</strong></button>'
function reducedMotion(){return matchMedia('(prefers-reduced-motion: reduce)').matches}
function popup(html){$('info').innerHTML=html;modal.showModal()}
$('rules').onclick=()=>popup('<h2>Правила</h2><p>10 вопросов, по 4 варианта. За каждый верный ответ получаешь балл. После выбора увидишь разбор. Выбирай мышью, касанием или клавишами 1–4. Секундомер идёт до ответа. Время на баллы не влияет.</p><p>Проверяем знание сленга и шкал. В конце можешь отправить другу те же вопросы.</p>'+primary('Понятно','ok'))||($('ok').onclick=()=>modal.close())
function tone(hz){if(!sound)return;try{audio??=new AudioContext();let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=hz;o.connect(g).connect(audio.destination);g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.18);o.start();o.stop(audio.currentTime+.2)}catch{}}
const buffers={}
let playing,version=0
try{sound=localStorage.looksSound!=='off'}catch{}
function soundState(){
 $('sound').setAttribute('aria-pressed',String(sound))
 $('sound').title=sound?'Выключить звук':'Включить звук'
}
soundState()
function prepareAudio(){
 if(!sound)return
 try{
  if(!audio){
   audio=new (window.AudioContext||window.webkitAudioContext)()
   for(const [key,data] of Object.entries(cues)){
    const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
    buffers[key]=audio.decodeAudioData(bytes.buffer).catch(()=>null)
   }
  }
  if(audio.state!=='running')audio.resume().catch(()=>{})
 }catch{}
}
function silence(){
 version++
 playing?.stop()
 playing=null
}
async function playCue(key){
 silence()
 if(!sound||!audio)return
 const token=version
 const buffer=await buffers[key]
 if(!buffer||version!==token||!sound||document.hidden)return
 playing=audio.createBufferSource()
 playing.buffer=buffer
 playing.connect(audio.destination)
 playing.start()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()})
$('sound').onclick=()=>{
 sound=!sound
 try{localStorage.looksSound=sound?'on':'off'}catch{}
 soundState()
 if(sound){prepareAudio();tone(720)}else silence()
}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function landing(){
silence()
stopClock()
active=false
training=topics.find(t=>location.hash==='#'+t.key)
let ids=location.hash.slice(1).split('-').map(Number)
let challenge=/^\d+(-\d+){9}$/.test(location.hash.slice(1))&&new Set(ids).size===10&&ids.every(i=>bank[i])
stage.innerHTML='<div class="hero"><section><div class="tag">'+(challenge?'Вызов от друга':training?training.name:'Квиз по луксмаксингу')+'</div><h1>Шаришь или<br><span>ларпишь?</span></h1><p>'+(training?training.hint:'«Во фронт HTN, на сайде MTN».<br>Перевод нужен?')+'</p>'+primary(challenge?'Принять вызов':training?'Начать раунд':'Тест на грея')+'<div class="meta">10 вопросов<em></em>~ 2 минуты</div><button id="topics">Выбрать тему ↓</button></section>'+pic+'</div>'
mountHead()
$('topics').onclick=()=>{
 popup('<h2>Выбери тему</h2><div class="modes">'+[...topics,{name:'Микс',hint:'Все три темы'}].map(t=>'<button>'+t.name+' <b>→</b><small>'+t.hint+'</small></button>').join('')+'</div>')
 $('info').querySelectorAll('.modes button').forEach((btn,i)=>btn.onclick=()=>{modal.close();train(topics[i])})
}
$('go').onclick=()=>start(challenge?ids:null)
}
$('home').onclick=()=>{if(!active)return landing();popup('<h2>Выйти из квиза?</h2><p>Ответы этого раунда не сохранятся.</p>'+primary('Выйти','exit'));$('exit').onclick=()=>{modal.close();landing()}}
function train(topic){
 training=topic
 history.replaceState(null,'',location.pathname+location.search+(topic?'#'+topic.key:''))
 start()
}
function pickRound(){
 // Exhaust unseen questions from the previous round first.
 const fresh=pool=>{
  const last=new Set(round)
  return [...shuffle(pool.filter(i=>!last.has(i))),...shuffle(pool.filter(i=>last.has(i)))]
 }
 if(training)return fresh(training.ids).slice(0,10)
 return shuffle(shuffle([...topics]).flatMap((t,i)=>fresh(t.ids).slice(0,i===0?4:3)))
}
function laughMouth(mouth,t){
  const open=(1-Math.cos(t/45))/2
  mouth.setAttribute('d','M200 284 Q249 271 298 284 Q250 '+(335+55*open)+' 200 284Z')
}
const laughMarkup='<div class="laugh"><img src="laugh.png" alt=""><svg viewBox="0 0 500 500" aria-hidden="true"><path fill="white" stroke="none" d="M201 286Q249 271 297 286L282 329Q249 373 216 329Z"/><path id="mouth" fill="black" stroke="black"/><path fill="white" stroke="none" d="M207 288Q248 275 291 288L287 296Q249 289 211 296Z"/></svg></div>'
const laughFrame=new Image()
laughFrame.src='laugh.png'
let clockId
function stopClock(){cancelAnimationFrame(clockId)}
function runClock(){
 const dial=$('dial'),readout=$('elapsed'),hand=$('hand')
 let elapsed=0,previous=performance.now()
 function tick(now){
  if(!dial.isConnected||locked)return
  if(!document.hidden&&!modal.open)elapsed+=Math.max(0,now-previous)
  previous=now
  const sec=Math.floor(elapsed/1000)
  const time=[Math.floor(sec/60),sec%60].map(x=>String(x).padStart(2,'0')).join(':')
  if(time!==readout.textContent)readout.textContent=time
  if(!reducedMotion())hand.style.transform='rotate('+elapsed*.06+'deg)'
  clockId=requestAnimationFrame(tick)
 }
 tick(previous)
}
const clockMarkup='<div class="watch" id="dial" role="timer" aria-label="Время ответа" aria-live="off"><svg viewBox="0 0 42 46" aria-hidden="true"><path d="M17 3h8m-4 0v5m13 4 3-3"/><circle cx="21" cy="26" r="18"/><circle cx="21" cy="26" r="14" stroke-dasharray="1 6.33"/><path id="hand" d="M21 29V13"/><circle cx="21" cy="26" r="2" fill="currentColor"/></svg><time id="elapsed">00:00</time></div>'
function trackGoal(name){
 try { window.ym?.(116571379,'reachGoal',name) } catch {}
}
function trackFaceRate(event){
 if(event.type==='auxclick' && event.button!==1)return
 const link=event.target.closest?.('a[href]')
 if(link?.hostname==='facerate.ru')trackGoal('facerate_click')
}
document.addEventListener('click',trackFaceRate,true)
document.addEventListener('auxclick',trackFaceRate,true)

function start(ids){
 window.scrollTo(0,0)
 trackGoal('quiz_start')
 picks.length=0;n=score=0;active=true;round=ids||pickRound();prepareAudio()
 if(reducedMotion()||!laughFrame.naturalWidth)return question()
 playCue('larp')
 headEvents?.abort()
 stage.innerHTML='<button class="intro" aria-label="Пропустить заставку"><div class="panel">'+laughMarkup+'<b>ХА</b><b>ХА</b><b>ХА</b></div></button>'
 const intro=stage.querySelector('.intro'),mouth=$('mouth')
 const begin=performance.now()
 function laugh(now){
  if(!intro.isConnected)return
  let t=now-begin
  if(t>1160)return question()
  laughMouth(mouth,t)
  requestAnimationFrame(laugh)
 }
 intro.onclick=question
 requestAnimationFrame(laugh)
}
const faces=['thinking','sigma'].map(name=>{
 const img=new Image()
 img.src=name+'.png'
 return img
})
function reaction(win){
 const scene=document.createElement('dialog')
 scene.className='reaction'
 scene.innerHTML='<div class="pose"><img src="'+faces[0].src+'" alt="Адам задумался"><b>?</b></div>'
 document.body.append(scene)
 scene.showModal()
 playCue('tick')
 return new Promise(resolve=>{
  let timer,finished=false
  function finish(){
   if(finished)return
   finished=true
   clearTimeout(timer)
   silence()
   scene.close()
   scene.remove()
   resolve()
  }
  scene.oncancel=e=>{e.preventDefault();finish()}
  timer=setTimeout(()=>{
   scene.classList.add(win?'sigma':'larp')
   scene.innerHTML='<div class="pose"><img src="'+(win?faces[1].src:laughFrame.src)+'" alt="'+(win?'Сигма-фейс':'Адам смеётся')+'"></div><strong>'+ (win?'SIGMA':'LARP')+'</strong>'
   if(!win){
    const pose=scene.querySelector('.pose')
    pose.innerHTML=laughMarkup
    const mouth=pose.querySelector('#mouth'),start=performance.now()
    const pulse=now=>{
     if(!scene.isConnected)return
     laughMouth(mouth,now-start)
     if(!reducedMotion())requestAnimationFrame(pulse)
    }
    pulse(start)
   }
   playCue(win?'sigma':'larp')
   scene.onclick=finish
   timer=setTimeout(finish,1100)
  },1000)
 })
}
document.addEventListener('keydown',e=>{
 if(!active||locked||e.repeat||e.altKey||e.ctrlKey||e.metaKey||modal.open)return
 if(/^[1-4]$/.test(e.key))stage.querySelectorAll('.choice')[Number(e.key)-1]?.click()
})
function question(){
silence()
headEvents?.abort()
locked=false
let q=bank[round[n]]
stage.innerHTML='<section class="game"><div class="row"><span>Вопрос '+(n+1)+' / 10</span>'+clockMarkup+'<span id=points>Верно '+score+'</span></div><div class="track" role="progressbar" aria-label="Номер вопроса" aria-valuenow="'+(n+1)+'" aria-valuemin="0" aria-valuemax="10" style="--prev:'+(n/10)+';--next:'+((n+1)/10)+'"></div><h3>'+q[0]+'</h3>'+shuffle([1,2,3,4]).map((v,i)=>'<button class="choice" data-v="'+v+'"><small>'+(i+1)+'</small>'+q[v]+'</button>').join('')+'<div id="feedback"></div></section>'
const game=stage.querySelector('.game')
if(game.getBoundingClientRect().top<0)window.scrollTo(0,0)
const answers=[...game.querySelectorAll('.choice')]
function ready(){
 if(!game.isConnected||locked)return
 answers.forEach(btn=>btn.disabled=false)
 runClock()
}
if(reducedMotion())ready()
else{
 answers.forEach(btn=>btn.disabled=true)
 setTimeout(ready,750)
}
answers.forEach(el=>el.onclick=async e=>{
 if(locked)return
 locked=true
 stopClock()
 const win=el.dataset.v==='1'
 const rect=el.getBoundingClientRect()
 el.style.setProperty('--x',e.detail?(e.clientX-rect.left)+'px':'50%')
 el.style.setProperty('--y',e.detail?(e.clientY-rect.top)+'px':'50%')
 el.classList.add('picked')
 answers.forEach(btn=>btn.disabled=true)
 prepareAudio()
 if(!reducedMotion())await new Promise(resolve=>setTimeout(resolve,220))
 if(!game.isConnected)return
 await reaction(win)
 if(!game.isConnected)return
 picks.push(Number(el.dataset.v))
 if(picks.length===10)trackGoal('quiz_complete')
 score+=Number(win)
 el.classList.remove('picked')
 answers.forEach(btn=>{
  if(btn.dataset.v==='1')btn.classList.add('yes')
  else if(btn===el)btn.classList.add('no')
 })
$('points').textContent='Верно '+score
$('feedback').innerHTML='<section><p><b>'+(win?'Верно!':'Мимо!')+'</b> '+q[5]+'</p>'+primary(n===9?'Мой результат':'Дальше')+'</section>'
$('go').onclick=()=>++n===10?result():question()
$('go').focus({preventScroll:true});$('go').scrollIntoView({block:'nearest',behavior:reducedMotion()?'instant':'smooth'})
})
}
landing()
