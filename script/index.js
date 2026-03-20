// lessons loading
const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayLssons(json.data));
};
loadLessons();

// remove active class from all buttons
const removeActive = () => {
  const buttons = document.querySelectorAll(".lesson-btn");
  buttons.forEach((button) => {
    button.classList.remove("btn-active");
  });
};

// word loading
const loadLevelWord = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const clickedLevel = document.getElementById(`lesson-${id}`);
      clickedLevel.classList.add("btn-active");
      displayLevelWord(data.data);
    });
};

// display lessons
const displayLssons = (lessons) => {
  const levelContainer = document.getElementById("levelContainer");
  levelContainer.innerHTML = "";
  for (let lesson of lessons) {
    const divBtn = document.createElement("div");
    divBtn.innerHTML = `
        <button id="lesson-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="lesson-btn btn btn-outline btn-primary">Lesson - ${lesson.level_no}</button>
    `;
    levelContainer.appendChild(divBtn);
  }
};

// display words
const displayLevelWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if (words.length === 0) {
    wordContainer.innerHTML = `
    <div class="space-y-4 bg-white p-5 rounded-lg py-7 text-center col-span-full">
      <img src="./assets/alert-error.png" alt="No words found" class="w-24 mx-auto">
      <h1 class="text-2xl font-bold text-center">No words found</h1>
      <p class="text-lg">Please select a different level to see the words.</p>
    </div>
    `;
    return;
  }

  words.forEach((word) => {
    console.log(word);
    const card = document.createElement("div");
    card.innerHTML = `
    <div class="space-y-4 bg-white p-5 rounded-lg py-7 text-center">
        <h1 class="text-2xl font-bold text-center">${word.word}</h1>
        <p class="font-semibold">${word.meaning}</p>
        <h2 class="text-xl font-bold text-center">${word.pronunciation}</h2>
        <div class="flex justify-between">
          <i class="fa-solid fa-circle-exclamation text-2xl" onclick="my_modal_2.showModal();loadWordDetails(${word.id})"></i>
          <i class="fa-solid fa-volume-high text-2xl"></i>
        </div>
      </div>
    `;
    wordContainer.appendChild(card);
  });
};

// word details modal
const loadWordDetails = (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayWordDetails(data.data));
};

// display word details
const displayWordDetails = (word) => {
  const modalContainer = document.getElementById("my_modal_2");
  modalContainer.innerHTML = `
    <div class="modal-box text-center">
      <h3 class="font-bold text-lg">${word.word}</h3>
      <p class="py-3  text-xl"><span class="font-semibold">Meaning :</span> ${word.meaning}</p>
      <p class="py-3 text-xl"><span class="font-semibold">Pronunciation :</span> ${word.pronunciation}</p>
      <div class="modal-action">
        <button class="btn" onclick="my_modal_2.close()">Close</button>
      </div>
    </div>
  `;
}
