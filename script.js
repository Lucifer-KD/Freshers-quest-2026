// ===========================
// FRESHERS QUEST '26'
// SCRIPT.JS - COMPLETE & FIXED
// ===========================

// ---------- SOUNDS ----------
const clickSound = new Audio("click.mp3");
const achievementSound = new Audio("achievement.mp3");
const chestSound = new Audio("chest.mp3");
const bgm = new Audio("bgm.mp3");

bgm.loop = true;
bgm.volume = 0.3;

clickSound.volume = 0.5;
achievementSound.volume = 0.7;
chestSound.volume = 0.8;

// ---------- SCREENS ----------
const bootScreen = document.getElementById("bootScreen");
const startScreen = document.getElementById("startScreen");
const nameScreen = document.getElementById("nameScreen");
const welcomeScreen = document.getElementById("welcomeScreen");
const dialogueScreen = document.getElementById("dialogueScreen");
const campusScreen = document.getElementById("campusScreen");
const questScreen = document.getElementById("questScreen");
const treasureScreen = document.getElementById("treasureScreen");
const certificateScreen = document.getElementById("certificateScreen");

// ---------- HUD ----------
const playerDisplay = document.getElementById("playerDisplay");
const xpFill = document.getElementById("xpFill");
const xpText = document.getElementById("xpText");
const levelText = document.getElementById("levelText");

// ---------- GAME ----------
let playerName = "";
let xp = 100;
let level = 1;

let current = 0;
let currentPlace = "";

let completedQuests = [];

// ---------- QUEST DATA ----------
const quests = {
    classroom: {
        title: "🏫 Classroom",
        description: "Find your classroom before the first lecture begins.",
        reward: "+100 XP",
        xp: 100
    },
    library: {
        title: "📚 Library",
        description: "Locate the library and discover new books.",
        reward: "+75 XP",
        xp: 75
    },
    canteen: {
        title: "☕ Canteen",
        description: "Grab a snack without spending all your money.",
        reward: "+50 XP",
        xp: 50
    },
    auditorium: {
        title: "🎭 Auditorium",
        description: "Attend the Freshers programme.",
        reward: "+175 XP",
        xp: 175
    }
};

// ---------- DIALOGUE ----------
const dialogue = [
    "Welcome to Freshers Quest '26! 👋",
    "Every senior was once a fresher.",
    "Explore every corner of the campus.",
    "Complete every quest to unlock the Secret Chest.",
    "Good luck, future legend! 🎮"
];

// ===========================
// BOOT LOADER
// ===========================
const progress = document.getElementById("progress");
const percent = document.getElementById("percent");

let loadingValue = 0;

const loading = setInterval(() => {
    loadingValue++;
    progress.style.width = loadingValue + "%";
    percent.innerText = loadingValue + "%";

    if (loadingValue >= 100) {
        clearInterval(loading);
        setTimeout(() => {
            showScreen(startScreen);
        }, 600);
    }
}, 30);

// ===========================
// SCREEN MANAGER
// ===========================
function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(s => {
        s.classList.add("hidden");
    });
    screen.classList.remove("hidden");
}

// ===========================
// START BUTTON
// ===========================
document.getElementById("startBtn").onclick = () => {
    clickSound.currentTime = 0;
    clickSound.play();
    bgm.currentTime = 0;
    bgm.play().catch(() => {});
    showScreen(nameScreen);
};

// ===========================
// NAME SCREEN
// ===========================
document.getElementById("nameContinueBtn").onclick = () => {
    clickSound.currentTime = 0;
    clickSound.play();

    playerName = document.getElementById("playerName").value.trim();

    if (playerName === "") {
        playerName = "Player";
    }

    document.getElementById("welcomeTitle").innerText = "WELCOME " + playerName.toUpperCase();
    playerDisplay.innerText = "🎮 PLAYER: " + playerName.toUpperCase();

    showScreen(welcomeScreen);
};

// ===========================
// CONTINUE BUTTON
// ===========================
document.getElementById("continueBtn").onclick = () => {
    clickSound.currentTime = 0;
    clickSound.play();
    current = 0;
    showScreen(dialogueScreen);
    showDialogue();
};

// ===========================
// DIALOGUE
// ===========================
let typingTimer;

function showDialogue() {
    clearInterval(typingTimer);
    const box = document.getElementById("dialogueText");
    box.innerText = "";

    let text = (current === 0) ? "Welcome, " + playerName + "! 👋" : dialogue[current];
    let index = 0;

    typingTimer = setInterval(() => {
        box.innerText = text.substring(0, index);
        index++;
        if (index > text.length) {
            clearInterval(typingTimer);
        }
    }, 40);
}

// ===========================
// NEXT BUTTON
// ===========================
document.getElementById("nextBtn").onclick = () => {
    clickSound.currentTime = 0;
    clickSound.play();
    current++;

    if (current < dialogue.length) {
        showDialogue();
    } else {
        updateHUD();
        showScreen(campusScreen);
    }
};

// ===========================
// HUD
// ===========================
function updateHUD() {
    xpText.innerText = xp + " / 500";
    levelText.innerText = "⭐ LV " + level;
    xpFill.style.width = ((xp / 500) * 100) + "%";
}

// ===========================
// QUEST STATUS
// ===========================
function updateQuestStatus() {
    document.querySelectorAll(".place").forEach(button => {
        if (button.id === "chestBtn") return;
        const place = button.dataset.place;
        const status = button.querySelector(".status");

        if (completedQuests.includes(place)) {
            status.innerText = "✅ DONE";
        } else {
            status.innerText = "";
        }
    });
}

// ===========================
// CAMPUS BUTTONS
// ===========================
document.querySelectorAll(".place").forEach(button => {
    if (button.id === "chestBtn") return;

    button.onclick = () => {
        clickSound.currentTime = 0;
        clickSound.play();
        currentPlace = button.dataset.place;

        document.getElementById("questTitle").innerText = quests[currentPlace].title;
        document.getElementById("questDescription").innerText = quests[currentPlace].description;
        document.getElementById("questReward").innerText = "Reward: " + quests[currentPlace].reward;

        showScreen(questScreen);
    };
});

// ===========================
// BACK BUTTON
// ===========================
document.getElementById("backBtn").onclick = () => {
    clickSound.currentTime = 0;
    clickSound.play();
    showScreen(campusScreen);
};

// ===========================
// ACHIEVEMENT
// ===========================
function showAchievement(text) {
    achievementSound.currentTime = 0;
    achievementSound.play();
    const box = document.getElementById("achievement");
    document.getElementById("achievementText").innerText = text;
    box.classList.remove("hidden");

    setTimeout(() => {
        box.classList.add("hidden");
    }, 2500);
}

// ===========================
// COMPLETE QUEST
// ===========================
document.getElementById("completeBtn").onclick = () => {
    clickSound.currentTime = 0;
    clickSound.play();

    if (completedQuests.includes(currentPlace)) {
        showAchievement("✅ Quest Already Completed!");
        showScreen(campusScreen);
        return;
    }

    completedQuests.push(currentPlace);
    xp += quests[currentPlace].xp;

    if (xp >= 500) {
        xp = 500;
        showAchievement("🏆 MAX XP REACHED!");
    }

    updateHUD();
    updateQuestStatus();
    showAchievement("+" + quests[currentPlace].xp + " XP");

    if (completedQuests.length === Object.keys(quests).length) {
        document.getElementById("chestBtn").classList.remove("hidden");
        showAchievement("🎁 SECRET CHEST UNLOCKED!");
    }

    showScreen(campusScreen);
};

// ===========================
// SECRET CHEST
// ===========================
document.getElementById("chestBtn").onclick = () => {
    clickSound.currentTime = 0;
    clickSound.play();
    chestSound.currentTime = 0;
    chestSound.play();
    showScreen(treasureScreen);
};

// ===========================
// CLAIM REWARD
// ===========================
document.getElementById("claimBtn").onclick = () => {
    clickSound.currentTime = 0;
    clickSound.play();
    chestSound.currentTime = 0;
    chestSound.play();

    document.getElementById("certificateName").innerText = playerName.toUpperCase();
    showAchievement("🏅 OFFICIAL FRESHER");

    setTimeout(() => {
        showScreen(certificateScreen);
    }, 1000);
};

// ===========================
// END CREDITS BUTTON
// ===========================
document.getElementById("creditsBtn").onclick = () => {
    clickSound.currentTime = 0;
    clickSound.play();
    showScreen(document.getElementById("creditsScreen"));
};

// ===========================
// EXIT BUTTON
// ===========================
document.getElementById("exitBtn").onclick = () => {
    clickSound.currentTime = 0;
    clickSound.play();
    bgm.pause();
    alert(
        "🎉 Thank you for playing Freshers Quest '26'!\n\n" +
        "We hope to see you on campus soon.\n\n" +
        "You may now close this page."
    );
};

// ---------- INITIALIZE ----------
updateHUD();
updateQuestStatus();
