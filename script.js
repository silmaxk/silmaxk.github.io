(function(){
  // Bubble letters: split each line of the title so every letter floats on its own
  var n=0;
  document.querySelectorAll('.ln').forEach(function(ln){
    var t=ln.textContent, start=n; ln.textContent='';
    ['edge','fill'].forEach(function(kind){
      n=start; var row=document.createElement('span'); row.className='row '+kind; row.setAttribute('aria-hidden','true');
      Array.from(t).forEach(function(ch){var i=document.createElement('i'); i.textContent=ch===' '?'\u00a0':ch; i.style.setProperty('--i',n++); row.appendChild(i);});
      ln.appendChild(row);
    });
  });
  // Pause button
  var hero=document.getElementById('top'), b=document.querySelector('.still');
  b.addEventListener('click',function(){var on=hero.classList.toggle('calm'); b.setAttribute('aria-pressed',on); b.textContent=on?'Resume floating':'Pause floating';});
  // Top bar, and the soot sprite that rides the line as you scroll
  var bar=document.querySelector('.bar'), line=document.querySelector('.line'), loco=document.querySelector('.loco'), busy=false;
  function tick(){busy=false;
    bar.classList.toggle('on',hero.getBoundingClientRect().bottom<120);
    var r=line.getBoundingClientRect(), last=line.querySelector('ol').lastElementChild.offsetTop, p=innerHeight*.42-r.top;
    loco.style.transform='translateY('+Math.round(Math.max(0,Math.min(last,p)))+'px)';
  }
  function ask(){if(!busy){busy=true;requestAnimationFrame(tick);}}
  addEventListener('scroll',ask,{passive:true}); addEventListener('resize',ask); tick();
})();
