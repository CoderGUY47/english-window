// 1. Initialize Global State from LocalStorage
window.isLoggedIn = localStorage.getItem("isLoggedIn") === "true"; 

const createElements = (arr) => {
  if (!arr) return "";
  const htmlElements = arr.map((el) => `<span class="btn btn-xs btn-outline uppercase">${el}</span>`);
  return htmlElements.join(" ");
};

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN";
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status) => {
  const spinner = document.getElementById("spinner");
  const wordContainer = document.getElementById("word-container");
  if (status === true) {
    spinner.classList.remove("hidden");
    wordContainer.classList.add("hidden");
  } else {
    spinner.classList.add("hidden");
    wordContainer.classList.remove("hidden");
  }
};

const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res => res.json())
    .then((json) => displayLesson(json.data));
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  lessonButtons.forEach(btn => btn.classList.remove("active"));
};

const loadLevelWord = (id) => {
  manageSpinner(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then(res => res.json())
    .then((data) => {
      removeActive();
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      if (clickBtn) clickBtn.classList.add("active");
      displayLevelWord(data.data);
    });
};

const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
}

const displayWordDetails = (word) => {
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = `
      <div class="space-y-4">
        <h2 class="text-2xl font-bold">${word.word} : ${word.pronunciation}</h2>
        <div>
          <h2 class="text-lg font-semibold text-primary">Meaning</h2>
          <p class="font-bangla">${word.meaning}</p>
        </div>
        <div>
          <h2 class="text-lg font-semibold text-primary">Example</h2>
          <p class="font-bangla italic">"${word.sentence}"</p>
        </div>
        <div>
          <h2 class="text-lg font-semibold text-primary">Synonyms</h2>
          <div class="flex flex-wrap gap-2 mt-2">${createElements(word.synonyms)}</div>
        </div>
      </div>
  `;
  document.getElementById("word_modal").showModal();
}

const displayLevelWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = ""; 

  if (!words || words.length === 0) {
    wordContainer.innerHTML = `
      <div class="text-center col-span-full py-10">
        <img class="flex mx-auto justify-center w-[100px]" src="./assets/alert-error.png" alt="No words found" class="mx-auto mb-6 w-48 opacity-70">
        <h3 class="font-bangla text-md font-normal text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h3>
        <p class="font-bangla text-4xl font-bold text-gray-900">নেক্সট Lesson এ যান</p>
      </div>`;
    manageSpinner(false);
    return;
  }

  words.forEach(word => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-xl shadow-md p-8 space-y-4 flex flex-col justify-between";
    card.innerHTML = `
        <div class="text-center mt-6">
          <h2 class="font-semibold text-2xl text-primary">${word.word}</h2>
          <p class="text-sm text-gray-500 mt-2">Meaning & Pronunciation</p>
          <p class="font-semibold text-lg font-bangla mt-1">"${word.meaning} / ${word.pronunciation}"</p>
        </div>
        <div class="flex justify-between mt-6">
          <button onclick="loadWordDetail(${word.id})" class="btn btn-circle btn-ghost bg-slate-100"><i class="fa-solid fa-circle-info text-xl"></i></button>
          <button onclick="pronounceWord('${word.word}')" class="btn btn-circle btn-ghost bg-slate-100"><i class="fa-solid fa-volume-high text-xl"></i></button>
        </div>
    `;
    wordContainer.append(card);
  });
  manageSpinner(false);
}

const displayLesson = (lessons) => {
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = ""; 

  // Check the global window state
  if (!window.isLoggedIn) {
    levelContainer.innerHTML = `
      <div class="bg-white rounded-xl shadow-lg text-center p-10 border border-slate-100 max-w-lg mx-auto">
        <h2 class="font-semibold text-2xl mb-4">Please log in to access lessons</h2>
        <p class="text-gray-500">You need to log in to view and learn vocabulary.</p>
      </div>`;
    return;
  }

  lessons.forEach(lesson => {
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
    <button id="lesson-btn-${lesson.level_no}" onClick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
      <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}
    </button>`;
    levelContainer.append(btnDiv);
  });
}

// Initial Call
loadLessons();

// Search logic
document.getElementById("btn-search").addEventListener("click", () => {
  const searchValue = document.getElementById("input-search").value.trim().toLowerCase();
  if (!searchValue) return;
  
  manageSpinner(true);
  fetch("https://openapi.programming-hero.com/api/words/all")
    .then(res => res.json())
    .then(data => {
      const filtered = data.data.filter(w => w.word.toLowerCase().includes(searchValue));
      displayLevelWord(filtered);
    });
});