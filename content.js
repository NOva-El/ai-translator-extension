chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  if (request.action === "getSelection") {
    const text = window.getSelection().toString();
    sendResponse({ text: text });
  }

});