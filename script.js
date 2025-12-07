const input = document.querySelector("input");
const btn = document.querySelector("button");
const taskInput = document.getElementById("taskList");

btn.addEventListener("click", addTask);

input.addEventListener("keyup", function (e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const text = input.value.trim();

  if (text === "") {
    alert("isi dulu lah pcae");
    return;
  }

  const li = document.createElement("li");
  li.textContent = text;

  const tombolHapus = document.createElement("span");
  tombolHapus.textContent = "Delate";

  li.appendChild(tombolHapus);

  taskInput.appendChild(li);

  input.value = "";

  tombolHapus.addEventListener("click", (e) => {
    li.remove();
  });
}

const typedText = document.getElementById("typedText");

// kata-kata
const words = ["AGUS ", "WANDI ", "PUTERA ", "Web beck-end DEVELOPER"];

// variabel
let currentWordIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

const speed = 120; // kecepatan ketik
const deleteSpeed = 80; // kecepatan hapus

function type() {
  // 1. Jika belum menghapus → ketik normal
  if (!isDeleting) {
    typedText.textContent += words[currentWordIndex][currentCharIndex];
    currentCharIndex++;

    // Kalau satu kata selesai → lanjut ke kata berikutnya
    if (currentCharIndex === words[currentWordIndex].length) {
      currentWordIndex++;

      // Jika sudah 3 kata → mulai mode hapus
      if (currentWordIndex === words.length) {
        isDeleting = true;
        return setTimeout(type, 500);
      }

      // Reset huruf untuk kata berikut
      currentCharIndex = 0;
      return setTimeout(type, 300);
    }

    return setTimeout(type, speed);
  }

  // 2. Mode delete → hapus semua huruf satu per satu
  if (isDeleting) {
    typedText.textContent = typedText.textContent.slice(0, -1);

    // Jika sudah kosong → ulang dari awal
    if (typedText.textContent.length === 0) {
      isDeleting = false;
      currentWordIndex = 0;
      currentCharIndex = 0;
      return setTimeout(type, 300);
    }

    return setTimeout(type, deleteSpeed);
  }
}

// mulai animasi
type();
