function configObserver() {
    // Select the target node
    const target = document.querySelector('title');

    // Create an observer instance
    const observer = new MutationObserver(() => {
        if(target.innerText.includes('Advertisement')) {
            browser.runtime.sendMessage({muted: true});
        }else{
            browser.runtime.sendMessage({muted: false});
        }
    });

    // Configuration of the observer
    const config = { subtree: true, characterData: true, childList: true };

    // Pass in the target node, as well as the observer options
    observer.observe(target, config);
}

if(document.readyState === 'loading') {
  // Loading hasn't finished yet
  document.addEventListener('DOMContentLoaded', configObserver);
}else{
  // `DOMContentLoaded` has already fired
  configObserver();
}
