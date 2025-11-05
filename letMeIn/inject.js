let checker = 0;

const popupClass = 'fc-ab-root';
const observerConfig = { attributes: true, childList: true, attributeFilter: ['style'] };

const removePopup = () => {
    const popupEl = document.getElementsByClassName(popupClass)[0];
    if (popupEl) {
        popupEl.remove();
    }
}

const observer = new MutationObserver((mutationList, mutationObserver) => {
    for (const mutation of mutationList) {
        if (mutation.type === 'childList' && mutation.addedNodes.length && mutation.addedNodes.item(0).className === popupClass) {
            removePopup();
            checker++;
        }
        if (mutation.type === 'attributes') {
            if (document.body.style.overflow === 'hidden') {
                document.body.style.overflow = 'auto';
                checker++;
            }
        }
    }
    if (checker >= 2) mutationObserver.disconnect();
})

observer.observe(document.body, observerConfig);