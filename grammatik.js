/* Grammatik-Trainer für den Türkisch-Trainer
   Jede Lektion: 1. Erklärung  2. Beispiele  3. Übungen mit Rückmeldung.
   Falsch beantwortete Aufgaben kommen am Ende der Runde nochmal.
   Neue Lektionen: einfach ein Objekt in LESSONS ergänzen. */
(function(){
'use strict';
var T = window.TT; if(!T) return;
var $ = function(id){return document.getElementById(id);};
var esc = T.esc;

function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x;}return a;}
function pick(a,n){return shuffle(a).slice(0,n);}

// ---------- Hilfen für Vokalharmonie ----------
function lastVowel(w){
  w=w.replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase();
  for(var i=w.length-1;i>=0;i--){ if('aeıioöuü'.indexOf(w[i])>=0) return w[i]; }
  return 'e';
}
var V4={a:'ı',ı:'ı',o:'u',u:'u',e:'i',i:'i',ö:'ü',ü:'ü'};
function particle(v,suf){ // v = ı/i/u/ü
  return 'm'+v+(suf==='siniz'?'s'+v+'n'+v+'z':suf==='sin'?'s'+v+'n':'');
}

// ---------- Lektionen ----------
var LESSONS = [
{ id:'hoeflich', icon:'🙏', title:'Danke, bitte, gerne',
  intro:'<p>Drei kleine Wörter, die du ständig brauchst:</p>'+
    '<table class="gt"><tr><td><b>Lütfen</b></td><td>bitte – wenn <u>du</u> um etwas bittest</td></tr>'+
    '<tr><td><b>Teşekkürler</b></td><td>danke</td></tr>'+
    '<tr><td><b>Memnuniyetle</b></td><td>sehr gern – wenn <u>dich</u> jemand um etwas bittet</td></tr></table>'+
    '<p class="gtip">⚠️ Falle: Das deutsche „Bitte!“ als Antwort auf „Danke“ ist <b>nicht</b> lütfen. Dafür sagt man „Rica ederim“ (kommt später).</p>'+
    '<p>Auf ein Angebot antwortest du mit <b>Evet, lütfen.</b> (Ja, bitte) oder <b>Hayır, teşekkürler.</b> (Nein, danke).</p>',
  examples:[['Su ister misiniz? – Evet, lütfen.','Möchten Sie Wasser? – Ja, bitte.'],['Yardım eder misin? – Memnuniyetle!','Hilfst du mir? – Sehr gern!'],['Teşekkürler!','Danke!']],
  make:function(){ return pick([
    {p:'Jemand reicht dir eine Decke. Was sagst du?',o:['Teşekkürler.','Lütfen.','Memnuniyetle.'],why:'Du bedankst dich → teşekkürler.'},
    {p:'Du möchtest höflich um Wasser bitten: „Su, …“',o:['lütfen','teşekkürler','memnuniyetle'],why:'Du bittest um etwas → lütfen.'},
    {p:'Kollegin: „Yardım eder misin?“ Du hilfst gern.',o:['Memnuniyetle!','Lütfen!','Teşekkürler!'],why:'Dich bittet jemand, du sagst „sehr gern“ → memnuniyetle.'},
    {p:'„Çay ister misiniz?“ – Du willst Tee.',o:['Evet, lütfen.','Evet, teşekkürler.','Hayır, lütfen.'],why:'Ja + bitte → Evet, lütfen.'},
    {p:'„Su ister misiniz?“ – Du willst kein Wasser.',o:['Hayır, teşekkürler.','Hayır, lütfen.','Evet, teşekkürler.'],why:'Nein + danke → Hayır, teşekkürler.'},
    {p:'Patientin: „Memnun oldum.“ Du antwortest:',o:['Ben de memnun oldum.','Memnuniyetle.','Lütfen.'],why:'„Freut mich auch“ → Ben de memnun oldum. (de = auch)'},
    {p:'Du bittest die Kollegin: „Kannst du bitte kurz warten?“',o:['Biraz bekler misin lütfen?','Biraz bekler misin teşekkürler?','Biraz bekler misin memnuniyetle?'],why:'Bitte (um etwas bitten) → lütfen.'},
    {p:'Patient sagt „Teşekkürler!“ – heißt das …',o:['Danke!','Bitte!','Gern!'],why:'teşekkürler = danke.',say:'Teşekkürler'},
    {p:'Was heißt „memnuniyetle“?',o:['sehr gern','bitte','danke'],say:'Memnuniyetle',why:'memnun (zufrieden) + -le (mit) → mit Freude, sehr gern.'}
  ],7); } },

{ id:'dusie', icon:'👥', title:'Du oder Sie?',
  intro:'<p>Kolleginnen duzt du, Patientinnen und Patienten siezt du. Das hörst du am <b>Ende</b>:</p>'+
    '<table class="gt"><tr><td><b>-sin / -sın / -sun</b></td><td>du</td></tr><tr><td><b>-siniz / -sınız / -sunuz</b></td><td>Sie</td></tr></table>'+
    '<p class="gtip">Merkhilfe: Sie ist höflicher – und hat mehr Buchstaben. <b>-sin</b> + <b>-iz</b> = <b>-siniz</b>.</p>',
  examples:[['Müsait misin?','Hast du Zeit? (Kollegin)'],['İyi misiniz?','Geht es Ihnen gut? (Patient)'],['Nasılsın? → Nasılsınız?','Wie geht es dir? → Wie geht es Ihnen?']],
  make:function(){ return pick([
    {p:'Du fragst die <b>Kollegin</b>, ob sie Zeit hat.',o:['Müsait misin?','Müsait misiniz?'],why:'Kollegin = du → -sin.'},
    {p:'Du fragst eine <b>Patientin</b>, ob es ihr gut geht.',o:['İyi misiniz?','İyi misin?'],why:'Patientin = Sie → -siniz.'},
    {p:'Du fragst den <b>Patienten</b>, ob er friert.',o:['Üşüyor musunuz?','Üşüyor musun?'],why:'Patient = Sie → -sunuz.'},
    {p:'Du bittest die <b>Kollegin</b> um Hilfe.',o:['Yardım eder misin?','Yardım eder misiniz?'],why:'Kollegin = du → -sin.'},
    {p:'<b>Kollegin</b>: Wie geht es dir?',o:['Nasılsın?','Nasılsınız?'],why:'du → -sın.'},
    {p:'<b>Patientin</b>: Wie geht es Ihnen?',o:['Nasılsınız?','Nasılsın?'],why:'Sie → -sınız.'},
    {p:'Der <b>Patient</b> soll bitte langsam sprechen.',o:['Yavaş konuşur musunuz?','Yavaş konuşur musun?'],why:'Sie → -sunuz.'},
    {p:'Die <b>Kollegin</b> soll kurz warten.',o:['Biraz bekler misin?','Biraz bekler misiniz?'],why:'du → -sin.'},
    {p:'<b>Patient</b>: Sprechen Sie Türkisch? (Achtung, auf der Karte steht die Du-Form!)',o:['Türkçe konuşuyor musunuz?','Türkçe konuşuyor musun?'],why:'Sie → -sunuz. Die Karte „…musun?“ ist die Du-Form.'},
    {p:'Was bedeutet die Endung <b>-siniz</b>?',o:['Sie','du','ich'],why:'-siniz = Sie (höflich).',say:'İyi misiniz?'}
  ],7); } },

{ id:'mi', icon:'❓', title:'mi, mı, mu oder mü?',
  intro:'<p>Mit <b>mi</b> wird ein Satz zur Ja/Nein-Frage. Es gibt 4 Formen – welche, bestimmt der <b>letzte Vokal</b> des Wortes davor:</p>'+
    '<table class="gt"><tr><td>a, ı</td><td>→ <b>mı</b></td><td>var <b>mı</b></td></tr><tr><td>e, i</td><td>→ <b>mi</b></td><td>iyi <b>mi</b></td></tr>'+
    '<tr><td>o, u</td><td>→ <b>mu</b></td><td>ağrıyor <b>mu</b></td></tr><tr><td>ö, ü</td><td>→ <b>mü</b></td><td>(kommt noch)</td></tr></table>'+
    '<p class="gtip">Merkhilfe: a/ı ohne Punkt → m<b>ı</b> ohne Punkt · e/i → m<b>i</b> mit Punkt · runder Mund (o, u) → m<b>u</b> · runder Mund mit Pünktchen (ö, ü) → m<b>ü</b>.</p>'+
    '<p>Die Person hängt hinten dran und macht das Echo mit: mi<b>siniz</b>, mu<b>sunuz</b>, mı<b>sınız</b>.</p>',
  examples:[['Ağrınız var mı?','a → mı'],['İyi misiniz?','i → mi'],['Üşüyor musunuz?','o → mu']],
  make:function(){
    var items=[['Ağrınız var','','Haben Sie Schmerzen?'],['Ateşiniz var','','Haben Sie Fieber?'],['İyi','siniz','Geht es Ihnen gut?'],['Daha iyi','siniz','Geht es Ihnen besser?'],
      ['Başınız ağrıyor','','Tut Ihr Kopf weh?'],['Mideniz bulanıyor','','Ist Ihnen übel?'],['Üşüyor','siniz','Frieren Sie?'],['Yoruldunuz','','Sind Sie erschöpft?'],
      ['İlaç işe yaradı','','Hat das Medikament gewirkt?'],['Ağrınız azaldı','','Haben die Schmerzen nachgelassen?'],['Su ister','siniz','Möchten Sie Wasser?'],
      ['Müsait','sin','Hast du Zeit?'],['Biraz bekler','sin','Kannst du kurz warten?'],['Yardım eder','sin','Kannst du mir helfen?'],
      ['Türkçe konuşuyor','sin','Sprichst du Türkisch?'],['Yavaş konuşur','sin','Kannst du langsam sprechen?']];
    return pick(items,8).map(function(it){
      var words=it[0].split(' '), lw=words[words.length-1], lv=lastVowel(lw), v=V4[lv];
      var right=particle(v,it[1]);
      var opts=[right].concat(['ı','i','u','ü'].filter(function(x){return x!==v;}).map(function(x){return particle(x,it[1]);}));
      return {p:'<span class="small">'+esc(it[2])+'</span><br><b>'+esc(it[0])+' ___ ?</b>',o:opts,
        why:'Letzter Vokal in „'+lw+'“ ist <b>'+lv+'</b> → <b>'+right+'</b>.',say:it[0]+' '+right+'?'};
    });
  } },

{ id:'mein', icon:'🫵', title:'mein, dein, Ihr',
  intro:'<p>„Mein“, „dein“ und „Ihr“ sind im Türkischen <b>Endungen</b> am Wort:</p>'+
    '<table class="gt"><tr><td><b>-ım / -im</b></td><td>mein</td><td>baş<b>ım</b></td></tr><tr><td><b>-ın / -in</b></td><td>dein</td><td>ad<b>ın</b></td></tr>'+
    '<tr><td><b>-ınız / -iniz</b></td><td>Ihr (Sie)</td><td>baş<b>ınız</b></td></tr></table>'+
    '<p>Endet das Wort auf einen Vokal, fällt der erste Vokal der Endung weg: mide → mide<b>m</b>, mide<b>niz</b>.</p>'+
    '<p class="gtip">Besonderheit: kar<b>ı</b>n verliert sein ı → kar<b>n</b>ım, kar<b>n</b>ınız.</p>',
  examples:[['Başım ağrıyor.','Mein Kopf tut weh.'],['Başınız ağrıyor mu?','Tut Ihr Kopf weh?'],['Senin adın ne?','Wie ist dein Name?']],
  make:function(){
    var N=[['Kopf',['başım','başın','başınız'],'ağrıyor'],['Bauch',['karnım','karnın','karnınız'],'ağrıyor'],['Magen',['midem','miden','mideniz'],'ağrıyor'],
      ['Schmerz',['ağrım','ağrın','ağrınız'],'var'],['Fieber',['ateşim','ateşin','ateşiniz'],'var'],['Name',['adım','adın','adınız'],'']];
    var P=['mein','dein','Ihr'], out=[];
    N.forEach(function(n){ var k=Math.floor(Math.random()*3);
      out.push({p:'<b>'+P[k]+' '+n[0]+'</b>',o:[n[1][k]].concat(n[1].filter(function(_,i){return i!==k;})),
        why:P[k]+' → '+['-ım/-im (mein)','-ın/-in (dein)','-ınız/-iniz (Ihr)'][k]+' → <b>'+n[1][k]+'</b>',say:n[1][k]});
    });
    out.push({p:'Patient: „Mein Kopf tut weh.“',o:['Başım ağrıyor.','Başınız ağrıyor.','Başın ağrıyor.'],why:'mein → başım.'});
    out.push({p:'Du fragst: „Tut Ihr Bauch weh?“',o:['Karnınız ağrıyor mu?','Karnım ağrıyor mu?','Karınız ağrıyor mu?'],why:'Ihr → karnınız (das ı von karın fällt weg).'});
    out.push({p:'Du fragst: „Haben Sie Fieber?“',o:['Ateşiniz var mı?','Ateşim var mı?','Ateşin var mı?'],why:'Wörtlich „Ist Ihr Fieber vorhanden?“ → ateşiniz.'});
    return shuffle(out).slice(0,8);
  } },

{ id:'ich', icon:'🙋', title:'Antworten in der Ich-Form',
  intro:'<p>Die Frage kommt mit <b>du/Sie</b>, deine Antwort mit <b>ich</b>. Du tauschst nur die Endung:</p>'+
    '<table class="gt"><tr><td>-siniz / -sin</td><td>→ <b>-im / -yim</b></td><td>İyi misiniz? → İyi<b>yim</b>.</td></tr>'+
    '<tr><td>-sunuz / -sun (bei -yor)</td><td>→ <b>-um</b></td><td>Üşüyor musunuz? → Üşüyor<b>um</b>.</td></tr>'+
    '<tr><td>-dunuz (Vergangenheit)</td><td>→ <b>-dum</b></td><td>Yoruldunuz mu? → Yorul<b>dum</b>.</td></tr>'+
    '<tr><td>-ınız (Ihr)</td><td>→ <b>-ım</b> (mein)</td><td>Ağrınız var mı? → Ağrı<b>m</b> var.</td></tr></table>'+
    '<p class="gtip">Und das Fragewort mi/mu fällt in der Antwort weg!</p>',
  examples:[['Müsait misin? → Evet, müsaitim.','Hast du Zeit? → Ja, ich habe Zeit.'],['Yardım eder misin? → Evet, yardım ederim.','Hilfst du? → Ja, ich helfe.']],
  make:function(){ return pick([
    {p:'„Üşüyor musunuz?“ – Ja, ich friere.',o:['Evet, üşüyorum.','Evet, üşüyor musunuz.','Evet, üşüyorsunuz.'],why:'-sunuz → -um, mu fällt weg.'},
    {p:'„Yoruldunuz mu?“ – Ja, ich bin erschöpft.',o:['Evet, yoruldum.','Evet, yoruldunuz.','Evet, yoruldum mu.'],why:'-dunuz → -dum.'},
    {p:'„İyi misiniz?“ – Mir geht es gut.',o:['İyiyim.','İyi misiniz.','İyisiniz.'],why:'-siniz → -yim (nach Vokal mit y).'},
    {p:'„Müsait misin?“ – Ja, ich habe Zeit.',o:['Evet, müsaitim.','Evet, müsaitsin.','Evet, müsait misin.'],why:'-sin → -im.'},
    {p:'„Yardım eder misin?“ – Ja, ich helfe.',o:['Evet, yardım ederim.','Evet, yardım edersin.','Evet, yardım eder misin.'],why:'-sin → -im: ederim.'},
    {p:'„Türkçe konuşuyor musun?“ – Ich spreche ein bisschen.',o:['Biraz konuşuyorum.','Biraz konuşuyorsun.','Biraz konuşuyor musun.'],why:'-sun → -um.'},
    {p:'„Ağrınız var mı?“ – Ja, ich habe Schmerzen.',o:['Evet, ağrım var.','Evet, ağrınız var.','Evet, ağrım var mı.'],why:'Ihr → mein: ağrınız → ağrım.'},
    {p:'„Ateşiniz var mı?“ – Ja, ich habe Fieber.',o:['Evet, ateşim var.','Evet, ateşiniz var.','Evet, ateşin var.'],why:'ateşiniz → ateşim.'},
    {p:'„Mideniz bulanıyor mu?“ – Ja, mir ist übel.',o:['Evet, midem bulanıyor.','Evet, mideniz bulanıyor.','Evet, midem bulanıyorum.'],why:'Ihr Magen → mein Magen: midem. Das Verb bleibt bei -yor (der Magen „tut“ es, nicht ich).'}
  ],7); } },

{ id:'nein', icon:'🙅', title:'Nein sagen – yok, -mıyor, değil',
  intro:'<p>Je nach Satz gibt es <b>vier</b> Arten, Nein zu sagen:</p>'+
    '<table class="gt"><tr><td>var</td><td>→ <b>yok</b></td><td>Ağrım <b>yok</b>.</td></tr>'+
    '<tr><td>-ıyor (gerade)</td><td>→ <b>-mıyor</b></td><td>Başım ağrı<b>mı</b>yor.</td></tr>'+
    '<tr><td>-dum (vorbei)</td><td>→ <b>-madım</b></td><td>Yorul<b>ma</b>dım.</td></tr>'+
    '<tr><td>Zustand (müsait, iyi)</td><td>→ <b>değil</b></td><td>Müsait <b>değilim</b>.</td></tr></table>'+
    '<p class="gtip">Merkhilfe: Das <b>m</b> ist das „Nein“ im Verb – es steht direkt nach dem Wortstamm.</p>',
  examples:[['Ağrınız var mı? → Hayır, ağrım yok.','Nein, keine Schmerzen.'],['Üşüyor musunuz? → Hayır, üşümüyorum.','Nein, ich friere nicht.']],
  make:function(){ return pick([
    {p:'„Ağrınız var mı?“ – Nein.',o:['Hayır, ağrım yok.','Hayır, ağrım var.','Hayır, ağrımıyor.'],why:'var → yok.'},
    {p:'„Ateşiniz var mı?“ – Nein.',o:['Hayır, ateşim yok.','Hayır, ateşim değil.','Hayır, ateşim var.'],why:'var → yok.'},
    {p:'„Başınız ağrıyor mu?“ – Nein.',o:['Hayır, başım ağrımıyor.','Hayır, başım yok.','Hayır, başım ağrıyor.'],why:'-ıyor → -mıyor.'},
    {p:'„Mideniz bulanıyor mu?“ – Nein.',o:['Hayır, midem bulanmıyor.','Hayır, midem yok.','Hayır, midem bulanıyor.'],why:'-ıyor → -mıyor.'},
    {p:'„Üşüyor musunuz?“ – Nein.',o:['Hayır, üşümüyorum.','Hayır, üşüyorum.','Hayır, üşüm yok.'],why:'-üyor → -müyor (+ -um für ich).'},
    {p:'„Yoruldunuz mu?“ – Nein.',o:['Hayır, yorulmadım.','Hayır, yoruldum.','Hayır, yorul yok.'],why:'-dum → -madım.'},
    {p:'„Müsait misin?“ – Nein.',o:['Hayır, müsait değilim.','Hayır, müsait yok.','Hayır, müsaitmiyorum.'],why:'Zustand → değil + -im.'},
    {p:'Welches Wort ist das „Nein“ in „ağrımıyor“?',o:['mı','ağrı','yor'],say:'ağrımıyor',why:'ağrı + <b>mı</b> + yor – das m-Stück ist die Verneinung.'}
  ],7); } }
];

// Mischrunde
LESSONS.push({ id:'mix', icon:'🎲', title:'Mischrunde (alles durcheinander)',
  intro:'<p>Aus jeder Lektion kommen ein paar Aufgaben – ideal zum Wiederholen.</p>', examples:[],
  make:function(){ var all=[]; LESSONS.forEach(function(l){ if(l.id!=='mix') all=all.concat(pick(l.make(),2)); }); return shuffle(all); } });

// ---------- Ablauf ----------
var stars=T.store.get('gstars',{}), cur=null, qs=[], q=null, total=0, firstRight=0, answered=false, wrongOnce={};

function show(id){ ['home','practice','done','browse','gram'].forEach(function(v){ var e=$(v); if(e) e.classList.toggle('hidden',v!==id); }); window.scrollTo(0,0); }

function renderList(){
  var h='<h1>🎓 Grammatik-Trainer</h1><p class="small">Jede Lektion: kurze Erklärung → Beispiele → Üben. Fehler kommen am Ende nochmal.</p>';
  LESSONS.forEach(function(l,i){
    var s=stars[l.id]||0;
    h+='<button class="sec big gl" data-l="'+i+'" style="text-align:left;margin-top:8px"><span style="font-size:20px">'+l.icon+'</span> '+esc(l.title)+
       '<span style="float:right">'+'★★★'.slice(0,s)+'<span style="opacity:.3">'+'★★★'.slice(s)+'</span></span></button>';
  });
  h+='<button class="big" id="gBack" style="margin-top:16px">← Zur Startseite</button>';
  $('gram').innerHTML=h;
  [].forEach.call($('gram').querySelectorAll('.gl'),function(b){ b.onclick=function(){ openLesson(LESSONS[+b.getAttribute('data-l')]); }; });
  $('gBack').onclick=T.home;
}
function openLesson(l){
  cur=l;
  var h='<div class="row" style="align-items:center;margin-bottom:8px"><button class="sec" id="gList" style="flex:0 0 auto">← Lektionen</button></div>'+
    '<h1>'+l.icon+' '+esc(l.title)+'</h1><div class="box gintro">'+l.intro+'</div>';
  if(l.examples.length){
    h+='<div class="box"><b>Beispiele</b>'+l.examples.map(function(e){
      return '<div class="dl" style="grid-template-columns:1fr auto"><div><div class="tr">'+esc(e[0])+'</div><div class="de">'+esc(e[1])+'</div></div><button class="sbtn" data-say="'+esc(e[0].split(' → ')[0].split(' – ')[0])+'">🔊</button></div>';
    }).join('')+'</div>';
  }
  h+='<button class="big" id="gStart">Jetzt üben ▶</button>';
  $('gram').innerHTML=h; window.scrollTo(0,0);
  $('gList').onclick=renderList; $('gStart').onclick=startQuiz;
  bindSay();
}
function bindSay(){ [].forEach.call($('gram').querySelectorAll('[data-say]'),function(b){ b.onclick=function(e){ e.stopPropagation(); T.speak(b.getAttribute('data-say')); }; }); }
function startQuiz(){
  qs=cur.make().map(function(x,i){ x.k=i; return x; }); total=qs.length; firstRight=0; wrongOnce={};
  next();
}
function next(){
  if(!qs.length){ finish(); return; }
  q=qs.shift(); answered=false;
  var opts=shuffle(q.o), done=total-qs.length;
  var h='<div class="row" style="align-items:center;margin-bottom:8px"><button class="sec" id="gStop" style="flex:0 0 auto">✕</button><div class="small" style="text-align:right">'+esc(cur.title)+' · '+Math.min(done,total)+' / '+total+(wrongOnce[q.k]?' · nochmal':'')+'</div></div>'+
    '<div class="bar"><i style="width:'+Math.round((done-1)/total*100)+'%"></i></div>'+
    '<div class="box" style="font-size:18px;line-height:1.4;text-align:center;padding:20px">'+q.p+'</div>'+
    opts.map(function(o){ return '<button class="sec big gopt" data-o="'+esc(o)+'" style="margin-top:8px">'+esc(o)+'</button>'; }).join('')+
    '<div id="gFb" class="box hidden" style="margin-top:12px"></div><button class="big hidden" id="gNext">Weiter →</button>';
  $('gram').innerHTML=h;
  $('gStop').onclick=function(){ openLesson(cur); };
  [].forEach.call($('gram').querySelectorAll('.gopt'),function(b){ b.onclick=function(){ answer(b); }; });
}
function answer(btn){
  if(answered) return; answered=true;
  var chosen=btn.getAttribute('data-o'), ok=chosen===q.o[0];
  [].forEach.call($('gram').querySelectorAll('.gopt'),function(b){
    var o=b.getAttribute('data-o');
    if(o===q.o[0]){ b.style.background='#2f8a57'; b.style.color='#fff'; }
    else if(b===btn){ b.style.background='#b5543f'; b.style.color='#fff'; }
    b.disabled=(o!==q.o[0]&&b!==btn);
  });
  if(ok && !wrongOnce[q.k]) firstRight++;
  if(!ok && !wrongOnce[q.k]){ wrongOnce[q.k]=1; qs.push(q); }
  else if(!ok){ qs.push(q); }
  var fb=$('gFb');
  fb.innerHTML='<div class="result '+(ok?'ok':'no')+'" style="margin:0 0 6px">'+(ok?'✓ Richtig!':'✗ Richtig wäre: '+esc(q.o[0]))+'</div><div>'+q.why+'</div>'+
    '<button class="sbtn" style="float:none;margin-top:8px" data-say="'+esc(q.say||q.o[0])+'">🔊 Anhören</button>';
  fb.classList.remove('hidden'); $('gNext').classList.remove('hidden'); $('gNext').onclick=next;
  bindSay();
}
function finish(){
  var pct=firstRight/total, s=pct>=.9?3:pct>=.7?2:1;
  if(s>(stars[cur.id]||0)){ stars[cur.id]=s; T.store.set('gstars',stars); }
  $('gram').innerHTML='<h1>'+'★★★'.slice(0,s)+'<span style="opacity:.3">'+'★★★'.slice(s)+'</span></h1>'+
    '<div class="box"><b>'+firstRight+' von '+total+'</b> gleich beim ersten Versuch richtig.<br><br><span class="small">'+
    (s===3?'Sitzt! Morgen kurz in der Mischrunde wiederholen.':s===2?'Gut! Lies die Erklärung nochmal und mach eine zweite Runde.':'Kein Problem – Erklärung nochmal lesen, dann gleich nochmal üben. Wiederholen ist der Trick.')+
    '</span></div><button class="big" id="gAgain">Nochmal üben</button><button class="sec big" id="gL2" style="margin-top:8px">← Lektionen</button>';
  $('gAgain').onclick=startQuiz; $('gL2').onclick=renderList;
}

T.openGram=function(){ show('gram'); renderList(); };
})();
