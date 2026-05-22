function sendMessage() {

    let userInput = document.getElementById("userInput").value;

    if(userInput.trim() === ""){
        return;
    }

    let chatbox = document.getElementById("chatbox");

    /* HIDE HERO SECTION */

    document.querySelector(".hero-section").style.display = "none";

    /* HIDE CARDS */

    document.querySelector(".cards").style.display = "none";

    /* USER MESSAGE */

    let userHTML = `
        <div class="userText">
            <span>${userInput}</span>
        </div>
    `;

    chatbox.innerHTML += userHTML;

    /* AUTO SCROLL */

    chatbox.scrollTop = chatbox.scrollHeight;

    /* LOADING MESSAGE */

    let loadingHTML = `
        <div class="botText loading-message" id="loading">
            <span>Typing...</span>
        </div>
    `;

    chatbox.innerHTML += loadingHTML;

    chatbox.scrollTop = chatbox.scrollHeight;

    fetch("/get?msg=" + encodeURIComponent(userInput))

    .then(response => response.text())

    .then(data => {

        /* REMOVE LOADING */

        document.getElementById("loading").remove();

        /* BOT MESSAGE */

        let botHTML = `
            <div class="botText">
                <span>${data}</span>
            </div>
        `;

        chatbox.innerHTML += botHTML;

        chatbox.scrollTop = chatbox.scrollHeight;
    });

    document.getElementById("userInput").value = "";
}

/* QUICK PROMPTS */

function quickPrompt(text){

    document.getElementById("userInput").value = text;

    sendMessage();
}

/* NEW CHAT */

function newChat(){

    document.getElementById("chatbox").innerHTML = "";

    document.querySelector(".hero-section").style.display = "block";

    document.querySelector(".cards").style.display = "grid";
}

/* ENTER KEY */

document.getElementById("userInput")

.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        sendMessage();
    }
});