document.addEventListener('DOMContentLoaded', ()=>{
  const open = document.getElementById('openModal');
  const modal = document.getElementById('modal');
  const close = document.getElementById('closeModal');
  const body = document.body;
  open && open.addEventListener('click', ()=> modal.classList.add('show'));
  close && close.addEventListener('click', ()=> modal.classList.remove('show'));

  // Toggle dark mode for demo
  const dm = document.createElement('button');
  dm.textContent = 'Toggle dark';
  dm.className = 'switch-break';
  dm.addEventListener('click', ()=>{
    body.classList.toggle('dark');
  });
  document.body.insertBefore(dm, document.body.firstChild);

  // Toggle broken mode for demonstration
  const br = document.createElement('button');
  br.textContent = 'Toggle simulate-broken UI';
  br.className = 'switch-break';
  br.addEventListener('click', ()=>{
    body.classList.toggle('broken');
    // Also toggle small fix style when not broken
    if(body.classList.contains('broken')){
      document.querySelector('.topbar')?.classList.remove('fixed-small');
    } else {
      document.querySelector('.topbar')?.classList.add('fixed-small');
    }
  });
  document.body.insertBefore(br, document.body.firstChild);

  // Add 'fixed-small' by default for responsive behavior unless page explicitly shows broken layout
  const topbarEl = document.querySelector('.topbar');
  if (topbarEl && !document.body.classList.contains('broken')){
    topbarEl.classList.add('fixed-small');
  }
});