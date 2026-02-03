const form = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    successMessage.style.display = 'block';
    form.reset();

    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 4000);
});

document.getElementById('year').textContent = new Date().getFullYear();
/* End of CONTACT SECTION */

const openVideo = document.getElementById("openVideo");
const videoModal = document.getElementById("videoModal");
const closeVideo = document.getElementById("closeVideo");
const youtubeFrame = document.getElementById("youtubeFrame");

// GANTI ID VIDEO YOUTUBE DI SINI
const youtubeURL = "https://www.youtube.com/embed/59S1IIoFhDM?autoplay=1";

openVideo.addEventListener("click", () => {
    youtubeFrame.src = youtubeURL;
    videoModal.classList.add("active");
});

closeVideo.addEventListener("click", () => {
    videoModal.classList.remove("active");
    youtubeFrame.src = ""; // stop video
});

// klik area gelap untuk close
videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) {
        videoModal.classList.remove("active");
        youtubeFrame.src = "";
    }
});
