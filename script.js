
/* =====================================
   SIX MONTHS OF US - JAVASCRIPT
===================================== */


/* PAGE SETTINGS */

const pageNames = [
    "home",
    "journey",
    "letter",
    "memories",
    "reasons",
    "surprise"
];

let currentPage = "home";


/* =====================================
   1. SEPARATE PAGE NAVIGATION
===================================== */

function updatePage(pageId, addHistory = true) {

    if (!pageNames.includes(pageId)) {
        return;
    }

    // Hide every page
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    const selectedPage = document.getElementById(pageId);

    selectedPage.classList.add("active");

    currentPage = pageId;

    // Update navigation buttons
    document.querySelectorAll(".nav-links button").forEach(button => {

        const buttonAction = button.getAttribute("onclick") || "";

        button.classList.toggle(
            "selected",
            buttonAction.includes("'" + pageId + "'")
        );

    });

    // Update previous and next buttons
    updateNavigationButtons();

    // Stop videos when leaving memories
    if (pageId !== "memories") {

        document.querySelectorAll(".gallery video").forEach(video => {
            video.pause();
        });

    }

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "auto"
    });

    // Update URL
    if (addHistory && location.hash !== "#" + pageId) {
        history.pushState(
            { page: pageId },
            "",
            "#" + pageId
        );
    }
}


// Function used by HTML buttons
function showPage(pageId) {
    updatePage(pageId, true);
}


/* =====================================
   2. PREVIOUS / NEXT BUTTONS
===================================== */

function updateNavigationButtons() {

    const index = pageNames.indexOf(currentPage);

    const previous = document.getElementById("prevBtn");
    const next = document.getElementById("nextBtn");

    const number = document.getElementById("pageNumber");

    previous.disabled = index === 0;

    next.disabled = index === pageNames.length - 1;

    number.textContent =
        String(index + 1).padStart(2, "0") +
        " / " +
        String(pageNames.length).padStart(2, "0");
}


function nextPage() {

    const index = pageNames.indexOf(currentPage);

    if (index < pageNames.length - 1) {

        showPage(pageNames[index + 1]);

    }

}


function previousPage() {

    const index = pageNames.indexOf(currentPage);

    if (index > 0) {

        showPage(pageNames[index - 1]);

    }

}


/* Browser back and forward */

window.addEventListener("popstate", () => {

    const page = location.hash.replace("#", "") || "home";

    updatePage(page, false);

});


/* =====================================
   3. FLOATING HEART ANIMATION
===================================== */

const heartContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    const heartTypes = [
        "♡",
        "♥",
        "💕",
        "💜",
        "💗",
        "✨"
    ];

    heart.textContent =
        heartTypes[Math.floor(Math.random() * heartTypes.length)];

    // Random horizontal position
    heart.style.left = Math.random() * 100 + "vw";

    // Random size
    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    // Random animation duration
    const duration = 5 + Math.random() * 6;

    heart.style.animationDuration = duration + "s";

    heartContainer.appendChild(heart);

    // Remove old hearts
    setTimeout(() => {

        heart.remove();

    }, duration * 1000);

}


// Create a heart every 500 milliseconds
setInterval(createHeart, 500);


/* =====================================
   4. ENVELOPE OPENING ANIMATION
===================================== */

let envelopeOpened = false;

function openEnvelope() {

    if (envelopeOpened) {
        return;
    }

    envelopeOpened = true;

    const envelope = document.getElementById("envelope");

    const hint = document.getElementById("hint");

    envelope.classList.add("open");

    hint.textContent =
        "A little message just for you... 💜";

    // Show letter after envelope opens
    setTimeout(() => {

        const message = document.getElementById("letterMessage");

        message.classList.add("show");

        typeLetter();

    }, 1200);

}


/* =====================================
   5. TYPING LETTER ANIMATION
===================================== */

// Customize this message whenever you want.

const letter = `Six months already! 🥹💜

Oovuru time yum june 11 ahh pakum bodhu takunu dec 11 varum nu nenaikaveyy ilaa.. evolo seekirama naal pogiruchu dii thangoo

Unaku naa epdi nandri soluven nu thrlaa enoda nala partner ahh nala pondatti yaa nala supporter ahh enaku ella eduthalyum enkuda irukaa

enakaga porandhava nee matum dhn indhaa love ahh veraa yarum deserve pana matangaaa.... naaa nenachen enoda amma appa shruthi ellam venam nu soluven nu nenaikaveyy ilaaa ana ipo solren enaku avanga ellam venam nee matum ela jenmatha layum venum....

innum nambaa life laaa neriyaa paka iruku unkudaaa matum dhn dii enoda vazhkai nee matum podhum diii enaku ella role yum nee matum dhnnn fill panraa enaku adhu podhum diii 

Happpppieeeeee six monthhh proposal anniversary, Darlingggggg (Yogapriya!) 💜

Enaku kedaichaa varum....

With love,
Pugazhenthi 💗`;


let typingStarted = false;

function typeLetter() {

    if (typingStarted) {
        return;
    }

    typingStarted = true;

    const target = document.getElementById("typedText");

    let index = 0;

    target.textContent = "";

    function type() {

        if (index < letter.length) {

            target.textContent += letter.charAt(index);

            index++;

            setTimeout(type, 35);

        }

    }

    type();

}


/* =====================================
   6. BACKGROUND MUSIC
===================================== */

const music = document.getElementById("music");

const musicButton = document.getElementById("musicBtn");

let musicPlaying = false;


async function toggleMusic() {

    if (!musicPlaying) {

        try {

            await music.play();

            musicPlaying = true;

            musicButton.textContent = "♫ Pause Music";

        }

        catch (error) {

            musicButton.textContent = "Music unavailable";

            console.log("Music could not be played:", error);

        }

    }

    else {

        music.pause();

        musicPlaying = false;

        musicButton.textContent = "♫ Play Music";

    }

}


/* =====================================
   7. INITIAL WEBSITE SETUP
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Open page from URL hash or home
    const initialPage =
        location.hash.replace("#", "") || "home";

    updatePage(
        pageNames.includes(initialPage) ? initialPage : "home",
        false
    );

    console.log("Six Months of Us 💜");

    console.log("Website successfully loaded!");

});
