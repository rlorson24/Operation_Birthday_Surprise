let current = 0;
let startX = 0;
let endX = 0;

const videoFiles = [
    "screen1.mp4",
    "screen2.mp4",
    "screen3.mp4"
];

const slider = document.getElementById("mainContent");
const bgMusic = document.getElementById("bgMusic");

// Create screens dynamically
function createScreens(){
    videoFiles.forEach(file => {
        const screen = document.createElement("div");
        screen.classList.add("screen");

        const video = document.createElement("video");
        video.src = "images/" + file;
        video.muted = true;
        video.playsInline = true;

        // Auto-advance when video ends
        video.addEventListener("ended", () => nextScreen());

        screen.appendChild(video);
        slider.appendChild(screen);
    });
}

// Start experience from welcome page
function startExperience(){
    document.getElementById("welcomeScreen").classList.remove("active");
    slider.style.display = "flex";
    document.querySelectorAll("video")[0].play();
    bgMusic.play();
    createScreens();
}

// Navigate to next screen
function nextScreen(){
    if(current < videoFiles.length - 1){
        current++;
        updateSlider();
    }
}

// Navigate to previous screen
function prevScreen(){
    if(current > 0){
        current--;
        updateSlider();
    }
}

// Update slider transform and play current video
function updateSlider(){
    slider.style.transform = `translateX(-${current*100}vw)`;
    const videos = document.querySelectorAll("video");
    videos.forEach(v => { v.pause(); v.currentTime = 0; });
    if(videos[current]) videos[current].play();
}

// Click navigation for desktop
document.addEventListener("click", function(e){
    if(slider.style.display !== "flex") return; // ignore if welcome
    if(e.clientX < window.innerWidth/2){
        prevScreen();
    } else {
        nextScreen();
    }
});

// Swipe navigation for mobile
document.addEventListener("touchstart", e => startX = e.changedTouches[0].screenX);
document.addEventListener("touchend", e => {
    endX = e.changedTouches[0].screenX;
    if(startX - endX > 50) nextScreen();
    if(endX - startX > 50) prevScreen();
});
