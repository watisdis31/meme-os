const boot = document.getElementById("boot");
const desktop = document.getElementById("desktop");
const icons = document.querySelectorAll(".icon[data-video]");
const shutdownIcon = document.querySelector(".icon.shutdown");
const thwomp = document.getElementById("thwomp");
const thwompVideo = document.getElementById("thwompVideo");
const startBtn = document.getElementById("start-btn");
const startMenu = document.getElementById("start-menu");
const startShutdown = document.getElementById("start-shutdown");
const shutdownScreen = document.getElementById("shutdown-screen");

const shutdownDialog = document.getElementById("shutdown-dialog");
const confirmShutdownBtn = document.getElementById("confirm-shutdown");
const cancelShutdownBtn = document.getElementById("cancel-shutdown");
const closeDialogBtn = document.querySelector("#shutdown-dialog .close-btn");

let zIndex = 10;
let isShuttingDown = false;

/* START BUTTON */
startBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  startMenu.classList.toggle("hidden");
});

/* CLICK OUTSIDE CLOSES START MENU */
document.addEventListener("click", () => {
  startMenu.classList.add("hidden");
});

/* PREVENT DIALOG CLICKS FROM CLOSING MENU */
shutdownDialog.addEventListener("click", (e) => {
  e.stopPropagation();
});

/* BOOT SEQUENCE */
setTimeout(() => {
  boot.classList.add("hidden");
  desktop.classList.remove("hidden");
}, 2500);

/* CREATE WINDOW */
function createWindow(videoFile, title) {
  const win = document.createElement("div");
  win.className = "window";
  win.style.left = Math.random() * 400 + "px";
  win.style.top = Math.random() * 200 + "px";
  win.style.zIndex = zIndex++;

  win.innerHTML = `
    <div class="title-bar">
      <span>${title}</span>
      <button>X</button>
    </div>
    <video src="assets/${videoFile}" autoplay loop muted controls></video>
  `;

  document.body.appendChild(win);

  /* CLOSE WINDOW */
  win.querySelector("button").onclick = () => {
    win.remove();
  };

  /* DRAG WINDOW */
  const bar = win.querySelector(".title-bar");
  let offsetX, offsetY, dragging = false;

  bar.onmousedown = (e) => {
    dragging = true;
    offsetX = e.clientX - win.offsetLeft;
    offsetY = e.clientY - win.offsetTop;
    win.style.zIndex = zIndex++;
  };

  document.onmousemove = (e) => {
    if (!dragging) return;
    win.style.left = e.clientX - offsetX + "px";
    win.style.top = e.clientY - offsetY + "px";
  };

  document.onmouseup = () => (dragging = false);
}

/* ICON CLICK */
icons.forEach((icon) => {
  icon.onclick = () => {
    createWindow(icon.dataset.video, "Definitely_Not_" + icon.dataset.video);
  };
});

/* OPEN SHUTDOWN DIALOG */
function shutDownOS() {
  shutdownDialog.classList.remove("hidden");
}

/* EXECUTE SHUTDOWN */
function executeShutdown() {
  if (isShuttingDown) return;
  isShuttingDown = true;

  shutdownDialog.classList.add("hidden");
  startMenu.classList.add("hidden");
  desktop.classList.add("hidden");

  shutdownScreen.style.display = "flex";

  setTimeout(() => {
    shutdownScreen.style.display = "none";

    thwomp.style.display = "flex";
    thwompVideo.currentTime = 0;
    thwompVideo.volume = 0.3;
    thwompVideo.muted = false;
    thwompVideo.play();
  }, 2500);
}

/* EXIT THWOMP */
thwomp.onclick = () => {
  thwompVideo.pause();
  thwomp.style.display = "none";
};

/* SHUTDOWN TRIGGERS */
shutdownDialog.classList.add("hidden");

shutdownIcon.addEventListener("click", shutDownOS);

startShutdown.addEventListener("click", (e) => {
  e.stopPropagation();
  shutDownOS();
});

/* DIALOG BUTTONS */
confirmShutdownBtn.onclick = executeShutdown;

cancelShutdownBtn.onclick = () => {
  shutdownDialog.classList.add("hidden");
};

closeDialogBtn.onclick = () => {
  shutdownDialog.classList.add("hidden");
};

/* KEYBOARD SUPPORT (VERY WIN98) */
document.addEventListener("keydown", (e) => {
  if (shutdownDialog.classList.contains("hidden")) return;

  if (e.key === "Enter") executeShutdown();
  if (e.key === "Escape") shutdownDialog.classList.add("hidden");
});
