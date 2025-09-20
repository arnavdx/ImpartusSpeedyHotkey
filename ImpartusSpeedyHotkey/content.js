chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.action) {
	case "x1": 
	document.getElementsByClassName("video-ctrl-speed-item")[5].click();
	break;  
	case "x125": 
	document.getElementsByClassName("video-ctrl-speed-item")[6].click();
	break;
	case "x15": 
	document.getElementsByClassName("video-ctrl-speed-item")[9].click();
	break;
}
  });