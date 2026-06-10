const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const barra = document.getElementById("barra");

const tempoAtual = document.getElementById("tempoAtual");
const tempoTotal = document.getElementById("tempoTotal");

playBtn.addEventListener("click", () => {

    if(audio.paused){

        audio.play();

        playBtn.innerHTML = "❚❚";

    }else{

        audio.pause();

        playBtn.innerHTML = "▶";

    }

});

audio.addEventListener("loadedmetadata", () => {

    barra.max = audio.duration;

    let min = Math.floor(audio.duration / 60);
    let seg = Math.floor(audio.duration % 60);

    if(seg < 10){
        seg = "0" + seg;
    }

    tempoTotal.textContent = `${min}:${seg}`;

});

audio.addEventListener("timeupdate", () => {

    barra.value = audio.currentTime;

    let min = Math.floor(audio.currentTime / 60);
    let seg = Math.floor(audio.currentTime % 60);

    if(seg < 10){
        seg = "0" + seg;
    }

    tempoAtual.textContent = `${min}:${seg}`;

});

barra.addEventListener("input", () => {

    audio.currentTime = barra.value;

});