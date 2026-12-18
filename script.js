
// =====================================
// BOARD KIT - POWERED BY DSA
// Main Frontend JavaScript
// =====================================

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");

        menuToggle.textContent =
            navMenu.classList.contains("open") ? "✕" : "☰";
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuToggle.textContent = "☰";
        });
    });
}


// TOAST NOTIFICATION

let toastTimer;

function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}


// CLASS SELECTION

function selectClass(classNumber) {

    localStorage.setItem("boardKitClass", classNumber);

    showToast(
        "Class " + classNumber +
        " selected! Your learning dashboard is coming soon."
    );

    console.log("Selected Class:", classNumber);
}


// CLASS 12 STREAM SELECTION

function selectStream(stream) {

    localStorage.setItem("boardKitStream", stream);

    showToast(
        stream + " selected! Stream resources are coming soon."
    );

    console.log("Selected Stream:", stream);
}


// RESOURCE NAVIGATION

function openResource(resource) {

    showToast(
        resource + " section is being developed. Stay tuned!"
    );

    console.log("Selected Resource:", resource);
}


// INITIALIZATION

document.addEventListener("DOMContentLoaded", () => {

    console.log("--------------------------------");
    console.log("BOARD KIT");
    console.log("A DSA Learning Initiative");
    console.log("Frontend loaded successfully.");
    console.log("--------------------------------");

});
