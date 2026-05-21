let startTime;
let elapsedTime = 0;
let timerInterval;
let running = false;

function timeToString(time){

    let hrs = Math.floor(time / 3600000);

    let mins = Math.floor((time % 3600000) / 60000);

    let secs = Math.floor((time % 60000) / 1000);

    let ms = Math.floor((time % 1000) / 10);

    return (
        hrs.toString().padStart(2,"0") + ":" +
        mins.toString().padStart(2,"0") + ":" +
        secs.toString().padStart(2,"0") + "." +
        ms.toString().padStart(2,"0")
    );
}

function print(txt){
    document.getElementById("display").innerHTML = txt;
}

function start(){

    if(running) return;

    running = true;

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(() => {

        elapsedTime = Date.now() - startTime;

        print(timeToString(elapsedTime));

    },10);
}

function pause(){

    clearInterval(timerInterval);

    running = false;
}

function reset(){

    clearInterval(timerInterval);

    running = false;

    elapsedTime = 0;

    print("00:00:00.00");

    document.getElementById("laps").innerHTML = "";
}

function lap(){

    if(!running) return;

    const laps = document.getElementById("laps");

    let li = document.createElement("li");

    li.innerHTML = `
        <span>Lap ${laps.children.length + 1}</span>
        <span>${timeToString(elapsedTime)}</span>
    `;

    laps.prepend(li);
}