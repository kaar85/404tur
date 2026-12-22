(function(){
  var start = new Date("2026-12-17T12:39:04+03:00").getTime();
  var ru = document.documentElement.lang !== "en";
  function two(n){ return (n<10?"0":"")+n; }
  function fmt(ms){
    var t=Math.max(0,Math.floor(ms/1000));
    var d=Math.floor(t/86400); t%=86400;
    var h=Math.floor(t/3600), m=Math.floor(t%3600/60), s=t%60;
    return ru ? (d+" дн "+two(h)+":"+two(m)+":"+two(s)) : (d+" d "+two(h)+":"+two(m)+":"+two(s));
  }
  function tick(){
    var els=document.querySelectorAll("[data-dev-timer]");
    for(var i=0;i<els.length;i++){ els[i].textContent=fmt(Date.now()-start); }
  }
  tick(); setInterval(tick,1000);
})();
