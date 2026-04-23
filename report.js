
const results = JSON.parse(localStorage.getItem("quizResults") || "{}");


const confidenceEl = document.getElementById("confidenceText");
const chipsEl = document.getElementById("topTraitChips");
const topCareersEl = document.getElementById("topCareers");
const explanationEl = document.getElementById("explanation");
const roadmapEl = document.getElementById("roadmap");



confidenceEl.textContent = "Your results are ready.";




if (results.traits && results.traits.length > 0) {
  chipsEl.innerHTML = results.traits
    .map(t => `<div class="chip">${t.trait} (${t.score})</div>`)
    .join("");
}



if (results.topCareers && results.topCareers.length > 0) {
  topCareersEl.innerHTML = results.topCareers
    .map((c, i) => `<li><strong>${i + 1}. ${c}</strong></li>`)
    .join("");
}


explanationEl.textContent = results.explanation || "";

roadmapEl.textContent = results.roadmap || "";


document.getElementById("quizStart").textContent =
  results.quizStart || "Not recorded";

document.getElementById("reportTime").textContent =
  results.quizEnd || new Date().toLocaleString();


function goBack() {
  window.location.href = "index.html";
}
