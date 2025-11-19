document.getElementById('openModal').addEventListener('click', ()=>{
  const modal=document.getElementById('modal'); modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  // trap focus
  const close = document.getElementById('closeModal'); close.focus();
});

document.getElementById('closeModal').addEventListener('click', ()=>{
  const modal=document.getElementById('modal'); modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='auto';
  document.getElementById('openModal').focus();
});

// close on escape
document.addEventListener('keydown', (e)=>{
  const modal=document.getElementById('modal');
  if(e.key==='Escape' && modal.getAttribute('aria-hidden')==='false'){
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow='auto';
    document.getElementById('openModal').focus();
  }
});

// Nice small fix: adjust for very narrow viewports to avoid overlap
function adjustHeader(){
  const header=document.querySelector('.site-header');
  if(window.innerWidth<400){
    header.style.flexDirection='column';
    header.style.alignItems='flex-start';
  } else {
    header.style.flexDirection='row';
    header.style.alignItems='center';
  }
}
window.addEventListener('resize', adjustHeader);
adjustHeader();
