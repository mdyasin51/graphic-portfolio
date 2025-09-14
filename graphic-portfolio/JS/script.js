<script>
    // set year
    document.getElementById('year').textContent = new Date().getFullYear();

    // project modal logic
    const cards = document.querySelectorAll('.card');
    const backdrop = document.getElementById('modalBackdrop');
    const modalTitle = document.getElementById('modalTitle');
    const modalImg = document.getElementById('modalImg');
    const modalDesc = document.getElementById('modalDesc');
    const modalTags = document.getElementById('modalTags');
    const modalClose = document.getElementById('modalClose');

    function openModal(card){
      modalTitle.textContent = card.dataset.title;
      modalImg.src = card.dataset.img;
      modalImg.alt = card.dataset.title;
      modalDesc.textContent = card.dataset.desc;
      modalTags.textContent = card.dataset.tags;
      backdrop.style.visibility = 'visible';
      backdrop.style.opacity = '1';
      backdrop.setAttribute('aria-hidden','false');
    }

    function closeModal(){
      backdrop.style.opacity = '0';
      backdrop.style.visibility = 'hidden';
      backdrop.setAttribute('aria-hidden','true');
    }

    cards.forEach(c=>{
      c.addEventListener('click',()=>openModal(c));
    });
    modalClose.addEventListener('click',closeModal);
    backdrop.addEventListener('click',(e)=>{ if(e.target===backdrop) closeModal(); });

    // keyboard close
    document.addEventListener('keydown',(e)=>{ if(e.key==='Escape') closeModal(); });
  </script>