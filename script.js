 const track = document.getElementById('cardsTrack');
  const container = document.getElementById('cardsContainer');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  const CARD_WIDTH = 210;
  const GAP = 40;
  const SCROLL_AMOUNT = CARD_WIDTH + GAP;

  let currentIndex = 0;

  function getVisibleCount() {
    return Math.floor(container.offsetWidth / SCROLL_AMOUNT);
  }

  function getTotalCards() {
    return track.children.length;
  }

  function getMaxIndex() {
    return getTotalCards() - getVisibleCount();
  }
  

  function updateButtons() {
    prevBtn.classList.toggle('hidden', currentIndex <= 0);
    nextBtn.classList.toggle('hidden', currentIndex >= getMaxIndex());
  }

  function scrollToIndex(index) {
    currentIndex = Math.max(0, Math.min(index, getMaxIndex()));
    track.style.transform = `translateX(-${currentIndex * SCROLL_AMOUNT}px)`;
    updateButtons();
  }

  nextBtn.addEventListener('click', () => scrollToIndex(currentIndex + 1));
  prevBtn.addEventListener('click', () => scrollToIndex(currentIndex - 1));

  // Init
  updateButtons();