 
 (() => {
    const stufftoremove = 'button[aria-label="Ask Youtube" i]';
const remove = () => {
    document.querySelectorAll(stufftoremove).forEach(element => element.remove());
}
remove();




const mutationObserver = new MutationObserver(() => { 
   remove();
})



mutationObserver.observe(document.body, {childList: true,
     attributes: true,
      subtree: true
    })

 })();

