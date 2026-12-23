/* الدليل الصوتي: يعمل تلقائيًا عند الضغط على زر «اطلب قطعة غيار» (مرة واحدة في الجلسة).
   لا يعمل إذا كان المستخدم قد أغلق أصوات الموقع. الملف يُحمَّل بعد اكتمال الصفحة. */
(function(){
var au=null,done=false;
try{done=sessionStorage.getItem('qt_req_guide')==='1'}catch(e){}
function init(){if(au||done)return;au=new Audio();au.preload='auto';au.volume=.85;au.src='request-guide.mp3'}
window.addEventListener('load',function(){setTimeout(init,1500)});
document.addEventListener('click',function(e){
 if(done)return;
 var a=e.target.closest&&e.target.closest('a.btn-primary[href="#request"]');if(!a)return;
 if(window.QT_SOUND&&QT_SOUND.isOn&&!QT_SOUND.isOn())return;
 init();
 try{au.currentTime=0}catch(x){}
 var p=au.play();if(p&&p.catch)p.catch(function(){});
 done=true;try{sessionStorage.setItem('qt_req_guide','1')}catch(x){}
},true);
})();
