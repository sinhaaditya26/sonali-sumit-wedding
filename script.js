const weddingDate = new Date("2027-01-29T00:00:00+05:30").getTime();
function updateCountdown(){
  const now = Date.now();
  const distance = weddingDate - now;
  const values = {
    days: Math.max(0, Math.floor(distance / 86400000)),
    hours: Math.max(0, Math.floor((distance % 86400000) / 3600000)),
    minutes: Math.max(0, Math.floor((distance % 3600000) / 60000)),
    seconds: Math.max(0, Math.floor((distance % 60000) / 1000))
  };
  Object.entries(values).forEach(([id,value]) => {
    const el = document.getElementById(id);
    if(el) el.textContent = String(value).padStart(2,"0");
  });
}
updateCountdown();
setInterval(updateCountdown,1000);

let hindi = false;
document.getElementById("langBtn").addEventListener("click", () => {
  hindi = !hindi;
  document.documentElement.lang = hindi ? "hi" : "en";
  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = hindi ? el.dataset.hi : el.dataset.en;
  });
  document.getElementById("langBtn").textContent = hindi ? "English" : "हिंदी";
});
const weddingMusic =
  document.getElementById("weddingMusic");

const musicToggle =
  document.getElementById("musicToggle");

if (weddingMusic && musicToggle) {

  weddingMusic.volume = 0.45;

  musicToggle.addEventListener("click", async () => {

    if (weddingMusic.paused) {

      try {
        await weddingMusic.play();
        musicToggle.textContent = "♫ Pause Music";
      } catch (error) {
        musicToggle.textContent = "♫ Try Again";
        console.error("Music could not play:", error);
      }

    } else {

      weddingMusic.pause();
      musicToggle.textContent = "♫ Play Wedding Music";

    }

  });

}

