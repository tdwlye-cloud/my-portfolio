const root = document.documentElement;
const sections = [...document.querySelectorAll("section")];
const links = document.querySelectorAll("nav a");

// 1. Progress bar and menu highlight
function onScroll() {
  const max = root.scrollHeight - window.innerHeight;
  const done = max > 0 ? window.scrollY / max : 0;
  document.querySelector("#progress").style.transform = `scaleX(${done})`;

  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top < window.innerHeight * 0.4) current = section;
  }
  if (done > 0.99) current = sections[sections.length - 1];
  for (const link of links) link.classList.toggle("active", link.hash === "#" + current.id);
}
window.addEventListener("scroll", onScroll);
window.addEventListener("resize", onScroll);
onScroll();

// 2. Glow follows the mouse
window.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") return;
  root.style.setProperty("--x", event.clientX + "px");
  root.style.setProperty("--y", event.clientY + "px");
});

// 3. Dark mode, remembered for next time
const themeButton = document.querySelector("#theme");
function setTheme(dark) {
  root.classList.toggle("dark", dark);
  themeButton.textContent = dark ? "☀ Light mode" : "☾ Dark mode";
  localStorage.setItem("dark", dark);
}
themeButton.addEventListener("click", () => setTheme(!root.classList.contains("dark")));
setTheme(localStorage.getItem("dark") === "true");

// 4. Sections fade in as you reach them
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.remove("hidden");
      observer.unobserve(entry.target);
    }
  }
});
for (const section of sections) {
  section.classList.add("hidden");
  observer.observe(section);
}