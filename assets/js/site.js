(function(){
  const navBtn=document.querySelector('.menu-toggle');
  const links=document.querySelector('.navlinks');
  if(navBtn&&links){navBtn.addEventListener('click',()=>{const open=links.classList.toggle('open');navBtn.setAttribute('aria-expanded',String(open));});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');navBtn.setAttribute('aria-expanded','false');}));}
  const images=[
    {id:'simulation',url:'../assets/img/dashboard-simulation.webp',alt:'Population synthétique de 100 transformateurs virtuels et événements fictifs'},
    {id:'fiabilite',url:'../assets/img/dashboard-fiabilite.webp',alt:'Courbes Kaplan–Meier, Nelson–Aalen et Weibull sur simulation'},
    {id:'maintenance',url:'../assets/img/dashboard-maintenance.webp',alt:'MTTR et disponibilité des transformateurs simulés'},
    {id:'prediction',url:'../assets/img/dashboard-randomforest.webp',alt:'Évaluation expérimentale du modèle Random Forest'}
  ];
  const galleryImg=document.getElementById('gallery-image');
  if(galleryImg){document.querySelectorAll('[data-gallery]').forEach(b=>b.addEventListener('click',()=>{
    const target=images.find(o=>o.id===b.dataset.gallery);if(!target)return;
    galleryImg.src=target.url;galleryImg.alt=target.alt;
    document.querySelectorAll('[data-gallery]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});
  }));}

})();

// Galleries for the battery and inverter reports. Images come from submitted reports.
(function(){
 const image=document.getElementById('alt-gallery-image');if(!image)return;
 document.querySelectorAll('.alt-gallery-btn').forEach(button=>button.addEventListener('click',()=>{
  const next=button.dataset.img;
  if(!next || !next.startsWith('../assets/img/'))return;
  image.src=next;image.alt=button.dataset.alt||'Figure du rapport';
  document.querySelectorAll('.alt-gallery-btn').forEach(other=>{
    const selected=other===button;other.classList.toggle('active',selected);other.setAttribute('aria-pressed',String(selected));
  });
 }));
})();
