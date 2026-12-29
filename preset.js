/* ضبط مسبق لنموذج الطلب في صفحات الماركات والمدن: يختار الماركة أو المدينة ويبقى قابلاً للتغيير */
(function(){
var P=window.QT_PRESET||{};
function setSel(id,val){var s=document.getElementById(id);if(!s||!val)return;
 for(var i=0;i<s.options.length;i++){if(s.options[i].value===val){s.value=val;s.dispatchEvent(new Event('change',{bubbles:true}));return}}}
setSel('car_make',P.make);
setSel('city',P.city);
})();
