/* آية أو حديث اليوم: يتغير تلقائيًا كل يوم (بتوقيت الرياض) بالتناوب بين آية وحديث. */
(function(){
var D=[
{k:'v',a:'فَاذْكُرُونِي أَذْكُرْكُمْ',r:'البقرة ١٥٢',e:'So remember Me; I will remember you.',re:'Al-Baqarah 2:152'},
{k:'h',a:'الدِّينُ النَّصِيحَةُ',r:'رواه مسلم',e:'Religion is sincere advice.',re:'Narrated by Muslim'},
{k:'v',a:'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',r:'الشرح ٥-٦',e:'Indeed, with hardship comes ease.',re:'Ash-Sharh 94:5-6'},
{k:'h',a:'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',r:'متفق عليه',e:'Actions are judged by intentions.',re:'Agreed upon (Bukhari & Muslim)'},
{k:'v',a:'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ',r:'الطلاق ٢-٣',e:'Whoever fears Allah, He will make a way out for him and provide for him from where he does not expect.',re:'At-Talaq 65:2-3'},
{k:'h',a:'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',r:'متفق عليه',e:'None of you truly believes until he loves for his brother what he loves for himself.',re:'Agreed upon (Bukhari & Muslim)'},
{k:'v',a:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',r:'الرعد ٢٨',e:'Surely in the remembrance of Allah do hearts find peace.',re:'Ar-Ra\'d 13:28'},
{k:'h',a:'مَنْ غَشَّنَا فَلَيْسَ مِنَّا',r:'رواه مسلم',e:'Whoever cheats us is not one of us.',re:'Narrated by Muslim'},
{k:'v',a:'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',r:'الطلاق ٣',e:'Whoever relies on Allah, He is enough for him.',re:'At-Talaq 65:3'},
{k:'h',a:'التَّاجِرُ الصَّدُوقُ الْأَمِينُ مَعَ النَّبِيِّينَ وَالصِّدِّيقِينَ وَالشُّهَدَاءِ',r:'رواه الترمذي',e:'The truthful, trustworthy merchant will be with the prophets, the truthful and the martyrs.',re:'Narrated by At-Tirmidhi'},
{k:'v',a:'وَقُل رَّبِّ زِدْنِي عِلْمًا',r:'طه ١١٤',e:'And say: My Lord, increase me in knowledge.',re:'Ta-Ha 20:114'},
{k:'h',a:'رَحِمَ اللَّهُ رَجُلًا سَمْحًا إِذَا بَاعَ وَإِذَا اشْتَرَى وَإِذَا اقْتَضَى',r:'رواه البخاري',e:'May Allah have mercy on a man who is generous when he sells, when he buys, and when he asks for his due.',re:'Narrated by Al-Bukhari'},
{k:'v',a:'وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ',r:'هود ١١٥',e:'And be patient, for Allah does not let the reward of the doers of good be lost.',re:'Hud 11:115'},
{k:'h',a:'فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا',r:'متفق عليه',e:'If they are truthful and make things clear, their transaction will be blessed.',re:'Agreed upon (Bukhari & Muslim)'},
{k:'v',a:'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',r:'البقرة ١٥٣',e:'Indeed, Allah is with the patient.',re:'Al-Baqarah 2:153'},
{k:'h',a:'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',r:'متفق عليه',e:'A good word is charity.',re:'Agreed upon (Bukhari & Muslim)'},
{k:'v',a:'وَأَحْسِنُوا إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ',r:'البقرة ١٩٥',e:'And do good; indeed, Allah loves the doers of good.',re:'Al-Baqarah 2:195'},
{k:'h',a:'مَنْ يُحْرَمِ الرِّفْقَ يُحْرَمِ الْخَيْرَ',r:'رواه مسلم',e:'Whoever is deprived of gentleness is deprived of good.',re:'Narrated by Muslim'},
{k:'v',a:'وَقُولُوا لِلنَّاسِ حُسْنًا',r:'البقرة ٨٣',e:'And speak to people good words.',re:'Al-Baqarah 2:83'},
{k:'h',a:'وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ',r:'رواه مسلم',e:'Allah helps His servant as long as the servant helps his brother.',re:'Narrated by Muslim'},
{k:'v',a:'وَأَوْفُوا بِالْعَهْدِ إِنَّ الْعَهْدَ كَانَ مَسْئُولًا',r:'الإسراء ٣٤',e:'And fulfil the covenant; indeed, the covenant will be asked about.',re:'Al-Isra 17:34'},
{k:'h',a:'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ',r:'رواه الترمذي',e:'Fear Allah wherever you are, follow a bad deed with a good one to erase it, and treat people with good character.',re:'Narrated by At-Tirmidhi'},
{k:'v',a:'وَأَوْفُوا الْكَيْلَ وَالْمِيزَانَ بِالْقِسْطِ',r:'الأنعام ١٥٢',e:'And give full measure and weight in justice.',re:'Al-An\'am 6:152'},
{k:'h',a:'إِنَّ اللَّهَ كَتَبَ الْإِحْسَانَ عَلَى كُلِّ شَيْءٍ',r:'رواه مسلم',e:'Indeed, Allah has prescribed excellence in everything.',re:'Narrated by Muslim'},
{k:'v',a:'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ',r:'المائدة ٢',e:'And cooperate in righteousness and piety.',re:'Al-Ma\'idah 5:2'},
{k:'h',a:'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',r:'رواه مسلم',e:'Whoever follows a path seeking knowledge, Allah makes easy for him a path to Paradise.',re:'Narrated by Muslim'},
{k:'v',a:'إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ',r:'النحل ٩٠',e:'Indeed, Allah commands justice and excellence.',re:'An-Nahl 16:90'},
{k:'h',a:'ارْحَمُوا مَنْ فِي الْأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ',r:'رواه أبو داود والترمذي',e:'Be merciful to those on earth, and the One in heaven will be merciful to you.',re:'Narrated by Abu Dawud & At-Tirmidhi'},
{k:'v',a:'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',r:'البقرة ٢٨٦',e:'Allah does not burden a soul beyond its capacity.',re:'Al-Baqarah 2:286'},
{k:'h',a:'إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا',r:'متفق عليه',e:'Among the best of you are those with the best character.',re:'Agreed upon (Bukhari & Muslim)'},
{k:'v',a:'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ',r:'الضحى ٥',e:'And your Lord is going to give you, and you will be satisfied.',re:'Ad-Duha 93:5'},
{k:'h',a:'مَنْ يَتَصَبَّرْ يُصَبِّرْهُ اللَّهُ',r:'متفق عليه',e:'Whoever strives to be patient, Allah will make him patient.',re:'Agreed upon (Bukhari & Muslim)'},
{k:'v',a:'وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ',r:'البقرة ٤٥',e:'And seek help through patience and prayer.',re:'Al-Baqarah 2:45'},
{k:'h',a:'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',r:'متفق عليه',e:'Whoever believes in Allah and the Last Day, let him speak good or remain silent.',re:'Agreed upon (Bukhari & Muslim)'},
{k:'v',a:'فَاسْتَبِقُوا الْخَيْرَاتِ',r:'البقرة ١٤٨',e:'So race to all that is good.',re:'Al-Baqarah 2:148'},
{k:'h',a:'مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ',r:'رواه مسلم',e:'Whoever relieves a believer of a worldly distress, Allah will relieve him of a distress on the Day of Resurrection.',re:'Narrated by Muslim'},
{k:'v',a:'إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ',r:'الرعد ١١',e:'Indeed, Allah will not change the condition of a people until they change what is in themselves.',re:'Ar-Ra\'d 13:11'},
{k:'h',a:'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',r:'متفق عليه',e:'A Muslim is one from whose tongue and hand other Muslims are safe.',re:'Agreed upon (Bukhari & Muslim)'}
];
var el=document.getElementById('dailyVerse');if(!el)return;
function today(){try{var p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-');
return Math.floor(Date.UTC(+p[0],+p[1]-1,+p[2])/864e5)}catch(e){return Math.floor((Date.now()+108e5)/864e5)}}
function render(){
 var en=window.QT_I18N&&window.QT_I18N.lang==='en',x=D[today()%D.length];
 el.setAttribute('dir',en?'ltr':'rtl');
 el.querySelector('.dv-lbl').textContent=en?(x.k==='v'?'Verse of the day':'Hadith of the day'):(x.k==='v'?'آية اليوم':'حديث اليوم');
 el.querySelector('.dv-txt').textContent=en?x.e:(x.k==='h'?'« '+x.a+' »':'﴿ '+x.a+' ﴾');
 el.querySelector('.dv-ref').textContent=en?x.re:x.r;
 el.hidden=false;
}
render();
if(window.QT_I18N&&QT_I18N.onChange)QT_I18N.onChange.push(render);
document.addEventListener('visibilitychange',function(){if(!document.hidden)render()});
})();
