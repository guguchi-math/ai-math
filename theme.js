/* 라이트/다크 스위치: 고른 값은 이 기기에 저장되고 모든 페이지에 적용된다 */
(function(){
 var KEY='aimath-theme',root=document.documentElement;
 function saved(){try{var v=localStorage.getItem(KEY);return v==='light'||v==='dark'?v:null}catch(e){return null}}
 function apply(){var v=saved();if(v)root.setAttribute('data-theme',v)}
 apply();
 document.addEventListener('DOMContentLoaded',function(){
  var b=document.createElement('button');b.type='button';b.id='theme-switch';
  var css=document.createElement('style');
  css.textContent='#theme-switch{position:fixed;right:14px;bottom:14px;z-index:1000;margin:0;width:auto;min-height:44px;padding:8px 16px;border-radius:999px;border:1.5px solid #8888;background:#fff;color:#1f2228;font:700 14px/1.2 system-ui,sans-serif;box-shadow:0 4px 14px #0004;cursor:pointer}:root[data-theme=dark] #theme-switch{background:#2b2f3a;color:#f3f4fa}body::after{content:"";display:block;height:68px}@media print{#theme-switch{display:none!important}}';
  document.head.appendChild(css);
  function current(){var v=root.getAttribute('data-theme');if(v)return v;
   var c=(getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g)||[255,255,255]);
   return 0.299*c[0]+0.587*c[1]+0.114*c[2]<128?'dark':'light'}
  function label(){var d=current()==='dark';b.textContent=d?'☀️ 라이트 모드':'🌙 다크 모드'}
  b.onclick=function(){var v=current()==='dark'?'light':'dark';root.setAttribute('data-theme',v);try{localStorage.setItem(KEY,v)}catch(e){}label()};
  document.body.appendChild(b);label();
  window.addEventListener('pageshow',function(){apply();label()});
 });
})();
