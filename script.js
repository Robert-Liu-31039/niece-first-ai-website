const themeButtons = document.querySelectorAll("[data-theme]");
const nameInput = document.querySelector("#visitor-name");
const welcomeButton = document.querySelector("#welcome-button");
const welcomeMessage = document.querySelector("#welcome-message");
const ideaButton = document.querySelector("#idea-button");
const ideaMessage = document.querySelector("#idea-message");

const ideas = [
  "請 AI 幫你想 3 個網站標題，選一個最喜歡的。",
  "請 AI 幫你寫一段自我介紹，放在網站首頁。",
  "請 AI 幫你想一個網站配色，例如天空藍、草地綠、太陽黃。",
  "請 AI 幫你列出一個寵物介紹網站需要哪些內容。",
  "請 AI 幫你把一句話改得更可愛、更清楚。"
];

let ideaIndex = 0;

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const theme = button.dataset.theme;
    document.body.className = `theme-${theme}`;
  });
});

welcomeButton.addEventListener("click", () => {
  const name = nameInput.value.trim();

  if (!name) {
    welcomeMessage.textContent = "先輸入你的名字，再讓網站跟你打招呼。";
    nameInput.focus();
    return;
  }

  welcomeMessage.textContent = `${name}，歡迎來到你的第一個 AI 小網站！今天你已經開始像小小網頁設計師一樣思考了。`;
});

ideaButton.addEventListener("click", () => {
  ideaMessage.textContent = ideas[ideaIndex];
  ideaIndex = (ideaIndex + 1) % ideas.length;
});
