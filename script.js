let current = 0;
let startX = 0;
let endX = 0;

const videoFiles = [
    "screen1.mp4",
    "screen2.mp4",
    "screen3.mp4"
];

const slider = document.getElementById("mainContent");
const progressContainer = document.getElementById("progressContainer");

window.onload = () => {
    setTimeout(() => {
        document.getElementById("loadingScreen").classList.remove("active");
        document.getElementById("passwordScreen").classList.add("active");
    }, 2000);

    createScreens();
};

function createScreens() {

    videoFiles.forEach(file => {

        const screen = document.createElement("div");
        screen.classList.add("screen");

        const video = document.createElement("video");
        video.src = "images/" + file;
        video.classList.add("screen-video");
        video.muted = true;
        video.playsInline = true;

        video.addEventListener("ended", () => {
            nextScreen();
        });

        screen.appendChild(video);
        slider.appendChild(screen);

        const bar = document.createElement("div");
        bar.classList.add("progress-bar");

        const fill = document.createElement("div");
        fill.classList.add("progress-fill");

        bar.appendChild(fill);
        progressContainer.appendChild(bar);
    });

    updateSlider();
}

function checkPassword() {
    const password = document.getElementById("passwordInput").value;

    if(password === "chaosqueen") {
        document.getElementById("passwordScreen").classList.remove("active");
        slider.style.display = "flex";
        document.getElementById("bgMusic").play();
        playCurrentVideo();
    } else {
        alert("Wrong code 😌");
    }
}

function nextScreen() {
    if(current < videoFiles.length - 1){
        current++;
        updateSlider();
    } else {
        celebrate();
    }
}

function prevScreen() {
    if(current > 0){
        current--;
        updateSlider();
    }
}

function updateSlider(){
    slider.style.transform = `translateX(-${current * 100}vw)`;
    playCurrentVideo();

    if(navigator.vibrate){
        navigator.vibrate(30);
    }
}

function playCurrentVideo(){

    const videos = document.querySelectorAll("video");
    const fills = document.querySelectorAll(".progress-fill");

    videos.forEach(v => {
        v.pause();
        v.currentTime = 0;
    });

    fills.forEach(f => f.style.width = "0%");

    let currentVideo = videos[current];

    if(currentVideo){
        currentVideo.play();

        currentVideo.addEventListener("timeupdate", () => {
            let percent = (currentVideo.currentTime / currentVideo.duration) * 100;
            fills[current].style.width = percent + "%";
        });
    }
}

/* TAP NAVIGATION */
document.addEventListener("click", function(e){
    if(e.clientX < window.innerWidth/2){
        prevScreen();
    } else {
        nextScreen();
    }
});

/* SWIPE */
document.addEventListener("touchstart", e => {
    startX = e.changedTouches[0].screenX;
});

document.addEventListener("touchend", e => {
    endX = e.changedTouches[0].screenX;

    if(startX - endX > 50) nextScreen();
    if(endX - startX > 50) prevScreen();
});

/* CONFETTI + FIREWORKS */
function celebrate(){

    const duration = 3000;
    const end = Date.now() + duration;

    (function frame(){
        confetti({ particleCount:8, angle:60, spread:80, origin:{x:0}});
        confetti({ particleCount:8, angle:120, spread:80, origin:{x:1}});
        confetti({ particleCount:8, angle:90, spread:100, origin:{y:0}});
        if(Date.now() < end) requestAnimationFrame(frame);
    })();

    setTimeout(()=>{
        confetti({
            particleCount:300,
            spread:160,
            origin:{y:0.6}
        });
    },600);
}

/* GLITTER CURSOR */
document.addEventListener("mousemove", e=>{
    const cursor = document.querySelector(".cursor");
    cursor.style.left = e.pageX+"px";
    cursor.style.top = e.pageY+"px";
});
