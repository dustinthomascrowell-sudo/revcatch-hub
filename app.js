/* nav shadow on scroll */
var hdr=document.getElementById('hdr');
addEventListener('scroll',function(){hdr.classList.toggle('stuck',scrollY>12)},{passive:true});
/* current year */
document.getElementById('yr').textContent=new Date().getFullYear();
/* ticker */
(function(){
  var items=['Lowest Price In The Country','Ships In 2–4 Business Days','Zero Core Hassle Guarantee','3-Year / 100K Mile Warranty','Free Drop-Ship Nationwide','CDJR · Ford · GM Specialists','Same-Day Order Processing','Prepaid Core Return Label'];
  var chk='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
  var h=items.map(function(t){return '<span class="tick">'+chk+t+'</span>'}).join('');
  document.getElementById('tickrow').innerHTML=h+h;
})();
/* stat count-up */
(function(){
  var done=false;
  function run(){
    if(done)return; done=true;
    document.querySelectorAll('.stat b[data-count]').forEach(function(el){
      var to=parseInt(el.dataset.count,10),t0=null;
      function step(t){ if(!t0)t0=t; var p=Math.min((t-t0)/900,1);
        el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+(p===1&&to===120?'+':'');
        if(p<1)requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  }
  var s=document.querySelector('.stats');
  if('IntersectionObserver' in window&&s){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){run();o.disconnect()}},{threshold:.3}).observe(s)}else{run()}
})();