browser.runtime.onMessage.addListener(request => {
    browser.tabs.query({url: "*://*.spotify.com/*"}).then(tabs => {
        tabs.forEach(tab => {
            if(request.muted) {
                // Mute tab
                browser.tabs.update(tab.id, {muted: true});
            }else{
                // Unmute tab
                browser.tabs.update(tab.id, {muted: false});
            }
        });
    }, console.error);
});
