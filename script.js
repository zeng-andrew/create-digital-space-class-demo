document
  .querySelector("#theme")
  .addEventListener("click", () => document.body.classList.toggle("dark"));
const toggle = document.querySelector("#toggle"),
  more = document.querySelector("#more");
toggle.addEventListener("click", () => {
  more.hidden = !more.hidden;
  toggle.setAttribute("aria-expanded", String(!more.hidden));
  toggle.textContent = more.hidden ? "展开介绍" : "收起介绍";
});
document.querySelector("#greet").addEventListener("click", () => {
  const n = document.querySelector("#visitor").value.trim();
  document.querySelector("#message").textContent = n
    ? `欢迎你，${n}！`
    : "请输入昵称。";
});
document.querySelector("#edit").addEventListener("submit", (e) => {
  e.preventDefault();
  const n = document.querySelector("#newname").value.trim(),
    b = document.querySelector("#newbio").value.trim();
  if (!n || !b) {
    alert("请输入昵称和简介。");
    return;
  }
  document.querySelector("#name").textContent = n + "的数字空间";
  document.querySelector("#bio").textContent = b;
});
