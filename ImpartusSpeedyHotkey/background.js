chrome.commands.onCommand.addListener((command) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
		let action = null;

    switch (command) {
      case "x1":
        action = "x1";
        break;
      case "x125":
        action = "x125";
        break;
      case "x15":
	action='x15';
	break;
    }

    if (action) {
      chrome.tabs.sendMessage(tabs[0].id, { action });
      
		}
    });
  
});
