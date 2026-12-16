// الوقت واليوم والتاريخ (ميلادي وهجري) في الصفحة الرئيسية، بتوقيت السعودية.
(function(){
  var el=document.getElementById('heroClock');if(!el)return;
  var TZ='Asia/Riyadh',F={};
  function mk(l){
    if(F[l])return F[l];
    var ar=l==='ar',loc=ar?'ar-SA-u-nu-latn':'en-GB';
    F[l]={
      day:new Intl.DateTimeFormat(ar?'ar-SA-u-ca-gregory-nu-latn':loc,{weekday:'long',timeZone:TZ}),
      greg:new Intl.DateTimeFormat(ar?'ar-SA-u-ca-gregory-nu-latn':loc,{day:'numeric',month:'long',year:'numeric',timeZone:TZ}),
      hij:new Intl.DateTimeFormat(ar?'ar-SA-u-ca-islamic-umalqura-nu-latn':'en-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric',timeZone:TZ}),
      time:new Intl.DateTimeFormat(ar?'ar-SA-u-ca-gregory-nu-latn':'en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true,timeZone:TZ})};
    return F[l]}
  var d=el.querySelector('.hc-day'),g=el.querySelector('.hc-greg'),h=el.querySelector('.hc-hij'),t=el.querySelector('.hc-time'),last='';
  function L(){return (window.QT_I18N&&QT_I18N.lang==='en')?'en':'ar'}
  function tick(){
    var l=L(),f=mk(l),n=new Date(),k=f.day.format(n)+f.greg.format(n);
    if(k!==last){last=k;d.textContent=f.day.format(n);g.textContent=f.greg.format(n);h.textContent=f.hij.format(n)}
    t.textContent=f.time.format(n);
  }
  tick();setInterval(function(){if(!document.hidden)tick()},1000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)tick()});
  if(window.QT_I18N&&QT_I18N.onChange)QT_I18N.onChange.push(function(){last='';tick()});
})();
