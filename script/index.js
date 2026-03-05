const createElements = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
};

//use this function to pronounce word when click the volume icon button
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  }
  else {
    document.getElementById("spinner").classList.add("hidden");
    document.getElementById("word-container").classList.remove("hidden");
  }
};


const loadLessons =() =>{
  fetch("https://openapi.programming-hero.com/api/levels/all") // promise of response
  .then(res => res.json()) //promise of json data
  .then((json) => displayLesson(json.data))
}

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn"); // used to remove active class from all lesson buttons when click another lesson button
  lessonButtons.forEach(btn => btn.classList.remove("active")); // remove active class from all lesson buttons
}

const loadLevelWord = (id) => {
  manageSpinner(true);
  //j click hobe, tar id ty bosabo
  const url =`https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
  .then(res => res.json())
  .then((data) => {
    removeActive(); // remove all active class  
    const clickBtn = document.getElementById(`lesson-btn-${id}`);
    clickBtn.classList.add("active"); // add active class
    displayLevelWord(data.data)
  })
}


const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
}

const displayWordDetails = (word) => {
  console.log(word);
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML =`
        <div class="">
        <h2 class="text-2xl font-bold">
          ${word.word} (<i class="fa-solid fa-microphone-lines"></i>) : ${word.pronunciation}
        </h2>
      </div>
      <div class="">
        <h2 class="text-xl font-semibold">Meaning</h2>
        <p class="font-bangla">${word.meaning}</p>
      </div>
      <div class="">
        <h2 class="text-xl font-semibold">Example</h2>
        <p class="font-bangla">${word.sentence}</p>
      </div>
      <div class="">
        <h2 class="text-xl font-semibold">Synonym</h2>
          <div class="flex flex-wrap space-y-2 gap-2 mt-4 uppercase">
            ${createElements(word.synonyms)}
          </div>
      </div>
      </div>
  `
  document.getElementById("word_modal").showModal();
}


//display levelwork
const displayLevelWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = ""; // display divs under the learn vocabulary when click button level id
  //when click another level id, then empty the display divs and show the new level id divs
  if(words.length == 0){
  wordContainer.innerHTML = `
    <div class="text-center col-span-full space-y-4">
      <img class="mx-auto" src="./assets/alert-error.png"/>
      <p class="font-bangla text-sm text-gray-400 tracking-wide font-normal">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h2 class="font-bangla text-3xl font-semibold tracking-wide">নেক্সট Lesson এ যান</h2>
    </div>
  `;
  manageSpinner(false);
  return;
}




  words.forEach(word => {
    //console.log(word);
    const card = document.createElement("div");
    card.innerHTML = `
        <div class="bg-white rounded-xl shadow-md text-center w-96 h-70 p-10 space-y-4">
          <div class="card-body items-center text-center">
            <h2 class="card-title font-semibold text-2xl -mt-7">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
            <p class="py-2 text-base">Meaning /Pronounciation</p>
            <p class="font-semibold text-xl font-bangla pb-8">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "Pronounciation পাওয়া  যায়নি"}"</p>
            <div class="flex gap-60 justify-between items-center">
              <button onclick="loadWordDetail(${word.id})" class="btn bg-indigo-100 hover:bg-indigo-200/60 size-11 rounded-md"><i class="fa-solid fa-circle-info text-xl text-slate-800"></i></button>
              <button onclick="pronounceWord('${word.word}')" class="btn bg-indigo-100 hover:bg-indigo-200/60 size-11 rounded-md"><i class="fa-solid fa-volume-high text-xl text-slate-800"></i></button>
            </div>
          </div>
        </div>
    `;
    wordContainer.append(card);
    manageSpinner(false);
  });
}

const displayLesson = (lessons) => {
  //get the conatiner & empty
const levelContainer = document.getElementById("level-container");
levelContainer.innerHTML = ""; //empty the container before append new lesson button
  //get  into every lessons
for (let lesson of lessons) {
    //create element 
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
    <button id="lesson-btn-${lesson.level_no}" onClick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
      <i class="fa-solid fa-book-open"></i> 
      Lesson - ${lesson.level_no}
    </button>
    `;
    //append into container
    levelContainer.append(btnDiv);
  //append into container
  }
}
loadLessons()




//searching word section
document.getElementById("btn-search").addEventListener("click", () => {
  removeActive(); // remove all active class when click search button
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
  .then((res) => res.json())
  .then((data) => {
    const allWords = data.data;
    const filteredWords = allWords.filter((word) =>
      word.word.toLowerCase().includes(searchValue)
    );
    console.log(filteredWords);
    displayLevelWord(filteredWords);
    });

})