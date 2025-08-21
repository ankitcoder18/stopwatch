var hr = 0;
var min = 0;
var sec = 0;
var count = 0;
var timer = false;

function start() {
    timer = true;
    stopwatch();
}

function stop() {
    timer = false;
}

function reset() {
    timer = false;
    hr = 0;
    min = 0;
    sec = 0;
    count = 0;
    document.getElementById('hr').innerHTML = "00";
    document.getElementById('min').innerHTML = "00";
    document.getElementById('sec').innerHTML = "00";
    document.getElementById('count').innerHTML = "00";
}

function stopwatch() {
    if (timer == true) {
        count = count + 1;

        if (count == 100) {
            sec = sec + 1;
            count = 0;
        }
        if (sec == 60) {
            min = min + 1;
            sec = 0;
        }
        if (min == 60) {
            hr = hr + 1;
            min = 0;
            sec = 0;
        }

        var hrstring = hr < 10 ? "0" + hr : hr;
        var minstring = min < 10 ? "0" + min : min;
        var secstring = sec < 10 ? "0" + sec : sec;
        var countstring = count < 10 ? "0" + count : count;

        document.getElementById('hr').innerHTML = hrstring;
        document.getElementById('min').innerHTML = minstring;
        document.getElementById('sec').innerHTML = secstring;
        document.getElementById('count').innerHTML = countstring;

        setTimeout("stopwatch()", 10);
    }
}

/* -------------------------
   🎤 Voice Control Section
-------------------------- */
window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (window.SpeechRecognition) {
    const recognition = new window.SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
        console.log("🎤 Voice recognition started. Say 'start', 'stop', or 'reset'");
    };

    recognition.onresult = (event) => {
        const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
        console.log("Heard: ", transcript);

        if (transcript.includes("start")) {
            start();
        } else if (transcript.includes("stop")) {
            stop();
        } else if (transcript.includes("reset")) {
            reset();
        }
    };

    recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
    };

    recognition.onend = () => {
        recognition.start(); // restart listening automatically
    };

    // Start listening
    recognition.start();
} else {
    alert("❌ Speech Recognition not supported in this browser. Please use Chrome or Edge.");
}
