(function(){
  // Чистое время разработки: суммарная длительность кластеров активности
  // (изменения файлов; разрыв > 30 минут = пауза). Обновляется скриптом
  // tools/обновить_таймер_сайта.py, не тикает по календарю.
  var ACTIVE_SECONDS = 111302;
  var AS_OF = "2026-12-24 10:12";
  var ru = document.documentElement.lang !== "en";
  function fmt(sec){
    var h=Math.floor(sec/3600), m=Math.floor(sec%3600/60), s=sec%60;
    return h+" ч "+((m<10?"0":"")+m)+" мин "+((s<10?"0":"")+s)+" с";
  }
  var els=document.querySelectorAll("[data-dev-timer]");
  for(var i=0;i<els.length;i++){
    els[i].textContent = fmt(ACTIVE_SECONDS);
    els[i].title = (ru?"Чистое время работы; паузы >30 мин исключены; на ":"Active work time; pauses >30 min excluded; as of ")+AS_OF;
  }
})();
