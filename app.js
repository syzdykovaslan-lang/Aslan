const welcomeScreen = document.getElementById("welcomeScreen");
const homeScreen = document.getElementById("homeScreen");
const startBtn = document.getElementById("startBtn");
const backBtn = document.getElementById("backBtn");
const loginBtn = document.getElementById("loginBtn");
const toast = document.getElementById("toast");

let toastHideTimer = null;

function showWelcome() {
  if (!welcomeScreen || !homeScreen) return;
  welcomeScreen.hidden = false;
  homeScreen.hidden = true;
  document.title = "Добро пожаловать";
}

function showHome() {
  if (!welcomeScreen || !homeScreen) return;
  welcomeScreen.hidden = true;
  homeScreen.hidden = false;
  document.title = "Главная";
}

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add("toast--visible");

  if (toastHideTimer) {
    window.clearTimeout(toastHideTimer);
  }

  toastHideTimer = window.setTimeout(() => {
    toast.classList.remove("toast--visible");
    window.setTimeout(() => {
      toast.hidden = true;
    }, 250);
  }, 2800);
}

if (startBtn) {
  startBtn.addEventListener("click", () => {
    showToast("Действие выполнено успешно");

    startBtn.disabled = true;
    const label = startBtn.textContent.trim();
    startBtn.textContent = "Загрузка…";

    window.setTimeout(() => {
      startBtn.disabled = false;
      startBtn.textContent = label;
      showHome();
    }, 500);
  });
}

if (backBtn) {
  backBtn.addEventListener("click", showWelcome);
}

if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    loginBtn.disabled = true;
    window.setTimeout(() => {
      loginBtn.disabled = false;
    }, 300);
  });
}
