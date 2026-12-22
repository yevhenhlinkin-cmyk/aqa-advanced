function delayedLog(text, ms) {
    setTimeout(() => {
        console.log(text);
    }, ms);
}

delayedLog('Hello after 2 seconds', 2000);
delayedLog('Hello after 1 second', 1000);
