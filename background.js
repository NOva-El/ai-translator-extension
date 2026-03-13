chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "translateText",
    title: "Translate to Russian",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {

  if (info.menuItemId === "translateText") {

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_OPENAI_API_KEY"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        messages: [
          {
            role: "user",
            content: "Detect whether this text is English or Norwegian and translate it into Russian: " + info.selectionText
          }
        ]
      })
    });

    const data = await response.json();

    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (translation) => {
        alert(translation);
      },
      args: [data.choices[0].message.content]
    });

  }

});