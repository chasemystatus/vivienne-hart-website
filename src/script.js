// Elements and responsive breakpoint

const menuToggle = document.querySelector("#menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const desktopBreakpoint = window.matchMedia("(min-width: 64rem)");

// Menu functions

if (menuToggle && primaryNavigation) {
  function closeMenu() {
    primaryNavigation.classList.add("hidden");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  // Event listeners

  menuToggle.addEventListener("click", function () {
    const isHidden = primaryNavigation.classList.contains("hidden");

    if (isHidden) {
      primaryNavigation.classList.remove("hidden");
      menuToggle.setAttribute("aria-expanded", "true");
    } else {
      closeMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (
      event.key === "Escape" &&
      menuToggle.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu();
      menuToggle.focus();
    }
  });

  desktopBreakpoint.addEventListener("change", function (event) {
    if (event.matches) {
      closeMenu();
    }
  });

  closeMenu();
  menuToggle.hidden = false;
}

//Hero audio player

const heroAudio = document.querySelector("#hero-audio-native");
const heroAudioButton = document.querySelector("#hero-audio-button");
const heroAudioPlay = document.querySelector("#hero-audio-play");
const heroAudioPause = document.querySelector("#hero-audio-pause");
const heroAudioLabel = document.querySelector("#hero-audio-label");
const heroAudioStatus = document.querySelector("#hero-audio-status");

if (
  heroAudio &&
  heroAudioButton &&
  heroAudioPlay &&
  heroAudioPause &&
  heroAudioLabel &&
  heroAudioStatus
) {
  function resetAudioButton() {
    heroAudioPlay.classList.replace("opacity-0", "opacity-100");
    heroAudioPause.classList.replace("opacity-100", "opacity-0");
    heroAudioLabel.textContent = "Listen";
  }

  heroAudioButton.addEventListener("click", function () {
    if (heroAudio.paused) {
      heroAudio.play().catch(function (error) {
        if (error.name === "AbortError") {
          return;
        }

        console.error(error);
        resetAudioButton();
        heroAudioStatus.textContent = "Unable to play audio. Please try again.";
      });
    } else {
      heroAudio.pause();
    }
  });

  heroAudio.addEventListener("play", function () {
    heroAudioPlay.classList.replace("opacity-100", "opacity-0");
    heroAudioPause.classList.replace("opacity-0", "opacity-100");
    heroAudioLabel.textContent = "Pause";
  });

  heroAudio.addEventListener("pause", resetAudioButton);
  heroAudio.addEventListener("ended", resetAudioButton);

  heroAudio.addEventListener("playing", function () {
    heroAudioStatus.textContent = "";
  });

  heroAudioButton.hidden = false;
  heroAudio.controls = false;
}

//Prevent simultaneous audio and video playback

const mainPerformanceVideo = document.querySelector(
  "#vivienne-performance-video",
);

if (heroAudio && mainPerformanceVideo) {
  heroAudio.addEventListener("play", () => {
    mainPerformanceVideo.pause();
  });
  mainPerformanceVideo.addEventListener("play", () => {
    heroAudio.pause();
  });
}

//Audio gallery elements

const audioCard = document.querySelector("[data-audio-player]");
const audioElementStatus = document.querySelector("#audio-element-status");

if (audioCard) {
  const playButton = audioCard.querySelector("button");
  const audioElement = audioCard.querySelector("audio");
  const playIcon = audioCard.querySelector("#play-icon");
  const pauseIcon = audioCard.querySelector("#pause-icon");
  
  const audioLabel = audioCard.querySelector("[data-audio-label]");

  function resetGalleryAudioButton() {
    playIcon.classList.replace("opacity-0", "opacity-100");
    pauseIcon.classList.replace("opacity-100", "opacity-0");
    audioLabel.textContent = "Play Jazz & swing";
  }

  playButton.addEventListener("click", function () {
    if (audioElement.paused) {
      audioElement.play().catch(function (error) {
        if (error.name === "AbortError") {
          return;
        }

        console.error(error);
        resetGalleryAudioButton();
        audioElementStatus.textContent =
          "Unable to play audio. Please try again.";
      });
    } else {
      audioElement.pause();
    }
  });

  audioElement.addEventListener("play", function () {
    playIcon.classList.replace("opacity-100", "opacity-0");
    pauseIcon.classList.replace("opacity-0", "opacity-100");
    audioLabel.textContent = "Pause Jazz & swing";
  });

  audioElement.addEventListener("pause", resetGalleryAudioButton);
  audioElement.addEventListener("ended", resetGalleryAudioButton);

  audioElement.addEventListener("playing", function () {
    audioElementStatus.textContent = "";
  });

  playButton.hidden = false;
  audioElement.controls = false;
}
