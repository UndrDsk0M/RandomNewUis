function applyScrollbar() {
  const card = document.getElementsByClassName('w-fit')[0];
  console.log(card);

    card.style.maxHeight = '500px';     // change height if needed
    card.style.overflowY = 'auto';
}

// Run once
applyScrollbar();

// Run again if page updates dynamically (React / SPA)
const observer = new MutationObserver(applyScrollbar);
observer.observe(document.body, {
  childList: true,
  subtree: true
});
