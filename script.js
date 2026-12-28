const $ = id => document.getElementById(id);
console.log("JavaScript is working!");

const toast = message => {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $("toast").classList.remove("show"), 2300);
};

// Password Protection
const PASSWORD = "4 ";

const passwordScreen = $("passwordScreen");
const passwordForm = $("passwordForm");
const passwordInput = $("passwordInput");
const passwordError = $("passwordError");

passwordForm.addEventListener("submit", event => {
  event.preventDefault();

  if (passwordInput.value === PASSWORD) {
    passwordScreen.remove();
    document.body.style.overflow = "";
  } else {
    passwordError.textContent = "الباسورد غلط، حاول تاني ♥";
    passwordInput.value = "";
    passwordInput.focus();
  }
});

// Start Button
$("startBtn").addEventListener("click", () => {
  $("story").scrollIntoView({behavior:"smooth"});
  toast("المفاجأة لسه في أولها ♥");
});

$("replayBtn").addEventListener("click", () => {
  window.scrollTo({top:0,behavior:"smooth"});
});

// Reveal Animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Interactive Surprises
document.querySelectorAll(".surprise-btn").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".surprise-card");
    const message = card.querySelector(".surprise-message");

    const willOpen = message.hidden;

    message.hidden = !willOpen;
    button.setAttribute("aria-expanded", String(willOpen));

    button.textContent = willOpen
      ? "اقفل المفاجأة"
      : "افتح المفاجأة";

    card.classList.toggle("opened", willOpen);

    if (willOpen) {
      toast("مفاجأة صغيرة مخصوص ليك ♥");
    }
  });
});

// Open Letter
$("openLetter").addEventListener("click", () => {
  const paper = $("letterPaper");
  const willOpen = paper.hidden;

  paper.hidden = !willOpen;

  $("openLetter").setAttribute("aria-expanded", String(willOpen));

  $("openLetter").querySelector(".envelope-label").textContent =
    willOpen ? "CLOSE NOTE" : "OPEN ME";
});

// Background Music
const song = new Audio("assets/song.mp3");
song.loop = true;

let soundOn = false;

$("soundToggle").addEventListener("click", async () => {
  try {
    if (!soundOn) {
      await song.play();

      soundOn = true;

      $("soundToggle").innerHTML = "♫ <span>إيقاف الصوت</span>";
      $("soundToggle").setAttribute("aria-pressed", "true");

      toast("تم تشغيل الأغنية ♥");

    } else {
      song.pause();

      soundOn = false;

      $("soundToggle").innerHTML = "♫ <span>الصوت</span>";
      $("soundToggle").setAttribute("aria-pressed", "false");

      toast("تم إيقاف الأغنية");
    }

  } catch (error) {
    console.error(error);
    toast("تعذّر تشغيل الأغنية");
  }
});

// Twinkling Stars
const canvas = $("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeStars() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;

  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  stars = Array.from({
    length: Math.min(100, Math.floor(innerWidth / 9))
  }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.4 + .2,
    a: Math.random() * .55 + .15,
    phase: Math.random() * 6
  }));
}

function drawStars(t) {
  ctx.clearRect(0, 0, innerWidth, innerHeight);

  stars.forEach(s => {
    const alpha = s.a * (.65 + .35 * Math.sin(t / 900 + s.phase));

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(239,216,177,${alpha})`;
    ctx.fill();
  });

  requestAnimationFrame(drawStars);
}

window.addEventListener("resize", resizeStars);

resizeStars();
requestAnimationFrame(drawStars);
