
const address = document.getElementById("address");
const addressForm = document.getElementById("addressForm");
const homeSearch = document.getElementById("homeSearch");
const homeInput = document.getElementById("homeInput");

const homePage = document.getElementById("homePage");
const sitePage = document.getElementById("sitePage");
const browserFrame = document.getElementById("browserFrame");
const openExternal = document.getElementById("openExternal");

const backButton = document.getElementById("back");
const forwardButton = document.getElementById("forward");
const reloadButton = document.getElementById("reload");
const homeButton = document.getElementById("home");

let historyList = [];
let historyIndex = -1;

function getURL(value) {
    value = value.trim();

    if (!value) return null;

    if (value.includes(" ") || !value.includes(".")) {
        return "https://www.google.com/search?q=" +
            encodeURIComponent(value);
    }

    if (!/^https?:\/\//i.test(value)) {
        value = "https://" + value;
    }

    try {
        const url = new URL(value);

        if (url.protocol !== "http:" &&
            url.protocol !== "https:") {
            return null;
        }

        return url.href;
    } catch {
        return null;
    }
}

function navigate(value, saveHistory = true) {
    const url = getURL(value);

    if (!url) {
        alert("Please enter a valid website or search.");
        return;
    }

    homePage.hidden = true;
    sitePage.hidden = false;

    address.value = url;
    openExternal.href = url;

    browserFrame.src = url;

    if (saveHistory) {
        historyList = historyList.slice(0, historyIndex + 1);
        historyList.push(url);
        historyIndex++;
    }
}

function goHome() {
    browserFrame.src = "about:blank";
    sitePage.hidden = true;
    homePage.hidden = false;
    address.value = "";
    homeInput.value = "";
}

addressForm.addEventListener("submit", function(event) {
    event.preventDefault();
    navigate(address.value);
});

homeSearch.addEventListener("submit", function(event) {
    event.preventDefault();
    navigate(homeInput.value);
});

document.querySelectorAll("[data-url]").forEach(button => {
    button.addEventListener("click", function() {
        navigate(this.dataset.url);
    });
});

backButton.addEventListener("click", function() {
    if (historyIndex > 0) {
        historyIndex--;
        navigate(historyList[historyIndex], false);
    }
});

forwardButton.addEventListener("click", function() {
    if (historyIndex < historyList.length - 1) {
        historyIndex++;
        navigate(historyList[historyIndex], false);
    }
});

reloadButton.addEventListener("click", function() {
    if (!sitePage.hidden) {
        browserFrame.src = browserFrame.src;
    }
});

homeButton.addEventListener("click", goHome);
