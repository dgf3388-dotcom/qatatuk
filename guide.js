/* الدليل الصوتي
   1) ترحيب تلقائي عند اكتمال تحميل الموقع (مرة واحدة في الجلسة). إذا منع المتصفح التشغيل التلقائي
      يبدأ الصوت عند أول لمسة أو نقرة من العميل.
   2) تعليمات الطلب عند الضغط على زر «اطلب قطعتك» (مرة واحدة في الجلسة).
   لا يعمل أي منهما إذا أغلق العميل أصوات الموقع. */
(function(){
var K1='qt_welcome',K2='qt_req_guide',VOL=.85;
function get(k){try{return sessionStorage.getItem(k)==='1'}catch(e){return false}}
function set(k){try{sessionStorage.setItem(k,'1')}catch(e){}}
function soundOn(){return !(window.QT_SOUND&&QT_SOUND.isOn&&!QT_SOUND.isOn())}
var wel=null,welDone=get(K1),welCancel=false,req=null,reqDone=get(K2),armed=false;

/* ---- ترحيب ---- */
function stopWelcome(){welCancel=true;disarm();if(wel&&!wel.paused){try{wel.pause()}catch(e){}}}
var gestEv=['pointerdown','touchend','click','keydown'];
function onGesture(){if(welDone||welCancel){disarm();return}if(wel&&!wel.paused)return;tryPlay(true)}
function arm(){if(armed)return;armed=true;gestEv.forEach(function(e){document.addEventListener(e,onGesture,{capture:true})})}
function disarm(){if(!armed)return;armed=false;gestEv.forEach(function(e){document.removeEventListener(e,onGesture,{capture:true})})}
function tryPlay(fromGesture){
  if(welDone||welCancel||!wel||!soundOn())return;
  var p=wel.play();
  if(p&&p.then)p.then(function(){welDone=true;set(K1);disarm()},function(){if(!fromGesture)arm()});
  else{welDone=true;set(K1)}
}
function startWelcome(){
  if(welDone||!soundOn())return;
  wel=new Audio();wel.preload='auto';wel.volume=VOL;
  var fired=false;function go(){if(fired)return;fired=true;tryPlay(false)}
  wel.addEventListener('canplay',go);
  wel.src='welcome.mp3';wel.load();
}
if(document.readyState==='complete')setTimeout(startWelcome,300);
else window.addEventListener('load',function(){setTimeout(startWelcome,300)});

/* ---- تعليمات الطلب ---- */
function initReq(){if(req||reqDone)return;req=new Audio();req.preload='auto';req.volume=VOL;req.src='request-guide.mp3'}
window.addEventListener('load',function(){setTimeout(initReq,4000)});
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a.btn-primary[href="#request"]');if(!a)return;
 stopWelcome();
 if(reqDone||!soundOn())return;
 initReq();
 try{req.currentTime=0}catch(x){}
 var p=req.play();if(p&&p.catch)p.catch(function(){});
 reqDone=true;set(K2);
},true);
})();
