
// 1) Clock & quiz start time (keeps your localStorage quizStartTime if present)
if (!localStorage.getItem("quizStartTime")) {
  localStorage.setItem("quizStartTime", new Date().toString());
}
const quizStartTime = localStorage.getItem("quizStartTime"); // string

function updateClock(){
  const now = new Date();
  const el = document.getElementById("dateTimeBox");
  if (el) el.textContent = now.toLocaleDateString() + " | " + now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

const quizData = [
  { round: "Interests & Enjoyment", questions: [
      { q: "When working on a project, what part attracts you most?", answers: ["Planning systems & logic", "Designing how it looks", "Working with people", "Organizing tasks"] },
      { q: "Which type of problems do you enjoy solving?", answers: ["Technical puzzles", "Creative challenges", "Emotional/people issues", "Practical/logistical problems"] },
      { q: "In a group task, which role naturally becomes yours?", answers: ["Technical person", "Idea generator", "Communicator", "Task organizer"] },
      { q: "If you could learn one skill instantly, what would it be?", answers: ["Coding", "Designing / styling", "Public speaking / counseling", "Business management"] },
      { q: "Which activity makes you lose track of time?", answers: ["Debugging or analysing", "Sketching / editing visuals", "Talking & helping others", "Planning events or schedules"] }
    ]},
  { round: "Skills & Strengths", questions: [
      { q: "People usually come to you for help with…", answers: ["Tech/logic", "Design/creativity", "Explaining things", "Practical plans"] },
      { q: "When learning, you remember things better by…", answers: ["Understanding the logic", "Visual examples", "Teaching or discussing", "Step-by-step notes"] },
      { q: "If you have 24 hours for a project, you will…", answers: ["Break into systems", "Prototype visuals", "Gather team input", "Make a strict plan"] },
      { q: "Which tasks drain your energy the most?", answers: ["Repetitive data work", "Forced creativity", "Too much alone time", "Chaotic unplanned work"] },
      { q: "Which sentence fits you best?", answers: ["I notice patterns quickly", "I generate ideas easily", "I connect with people", "I keep things organized"] }
    ]},
  { round: "Personality Traits", questions: [
      { q: "When entering a new place, what do you notice first?", answers: ["Systems and tools", "Colors and visuals", "People’s mood", "Rules and order"] },
      { q: "In group projects, what annoys you most?", answers: ["Lack of logic", "No creative thinking", "No teamwork", "Poor planning"] },
      { q: "Your thinking style is mostly…", answers: ["Analytical", "Imaginative", "Practical", "People-focused"] },
      { q: "You make decisions based on…", answers: ["Data/logic", "Intuition/feeling", "Practicality", "Group consensus"] },
      { q: "Which failure scares you the most?", answers: ["Technical failure", "Creative block", "Social misunderstanding", "Poor execution"] }
    ]},
  { round: "Values & Motivation", questions: [
      { q: "What motivates you most in a job?", answers: ["Learning and tools", "Creative freedom", "Helping others", "Stability and results"] },
      { q: "If a job is high-paying but boring, will you stay?", answers: ["Yes — if growth exists", "No — I need creativity", "Only if it helps many people", "Depends on long-term goals"] },
      { q: "Your ideal work impact is…", answers: ["Improve systems", "Make things beautiful", "Support people", "Lead places forward"] },
      { q: "Success depends on…", answers: ["Skills & practice", "Ideas & novelty", "Connections & empathy", "Planning & responsibility"] },
      { q: "Choose between safe vs risky but exciting offer:", answers: ["Safe job", "Risky & exciting", "Depends on timing", "Not sure yet"] }
    ]},
  { round: "Work Style Preferences", questions: [
      { q: "Your perfect workspace is…", answers: ["Tech & tools", "Creative studio", "Collaborative space", "Quiet and organized"] },
      { q: "How do you react when tasks change suddenly?", answers: ["Analyze & adapt", "Experiment & pivot", "Discuss with team", "Re-plan & schedule"] },
      { q: "Which work pace suits you?", answers: ["Fast technical sprints", "Flexible creative pace", "Steady collaborative pace", "Planned & scheduled pace"] },
      { q: "You prefer tasks that…", answers: ["Have logic", "Have creativity", "Have people interaction", "Have structure"] },
      { q: "Your problem-solving style is…", answers: ["Research & analysis", "Try & iterate", "Gather opinions", "Follow proven methods"] }
    ]}
];

const traitKeys = ['logical','creative','social','practical','leadership','research','tech','business','health','media'];
const careers = [
  "Software Engineer","Web Developer","Data Analyst","Cybersecurity Analyst","Database Administrator",
  "Graphic Designer","UI/UX Designer","Digital Artist","Animator","Video Editor",
  "HR Specialist","Psychologist","Teacher / Instructor","Customer Relationship Specialist","Public Relations Officer",
  "Project Manager","Event Coordinator","Office Administrator","Supply Chain Coordinator","Operations Assistant",
  "Business Manager","Team Lead","Product Manager","Entrepreneur","Startup Founder",
  "Historian","Social Researcher","Policy Analyst","Academic Writer","Archivist",
  "Machine Learning Engineer","AI Prompt Engineer","Robotics Technician","App Developer","Cloud Engineer",
  "Accountant","Financial Analyst","Marketing Specialist","Sales Executive","E-commerce Manager",
  "Counselor","Clinical Assistant","Rehabilitation Assistant","Mental Health Support Worker","Social Worker",
  "Content Creator","Social Media Manager","Script Writer","Video Journalist","Photographer"
];
const careerPrimaryTrait = Array.from({length: careers.length}, (_, i) => Math.floor(i / 5));


const traits = Object.fromEntries(traitKeys.map(k => [k,0]));
const answersChosen = Array(25).fill(undefined);
let roundIndex = 0, quesIndex = 0;

const roundTitle = document.getElementById('roundTitle');
const questionEl = document.getElementById('question');
const answersDiv = document.getElementById('answers');
const nextButton = document.getElementById('nextButton');
const progressBar = document.querySelector('.bar');

const totalQuestions = quizData.length * 5; 


function globalIndex(r,q){ return r*5 + q; }
function updateBar(){ if(progressBar) progressBar.style.width = (globalIndex(roundIndex,quesIndex)/totalQuestions*100) + '%'; }
function safeSetText(el, text){ if(el) el.textContent = text; }

// Trait rules (detailed rules from your earlier implementation)
function applyTraitRules(questionGlobalIndex, answerIndex){
  const add = (t,v=1) => { if(traits[t] !== undefined) traits[t] += v; };

  switch(questionGlobalIndex){
    case 0:
      if(answerIndex===0){ add('logical',2); add('tech',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('leadership',1); }
      if(answerIndex===3){ add('practical',2); add('business',1); }
      break;
    case 1:
      if(answerIndex===0){ add('logical',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('leadership',1); }
      break;
    case 2:
      if(answerIndex===0){ add('tech',2); add('logical',1); }
      if(answerIndex===1){ add('creative',2); add('business',1); }
      if(answerIndex===2){ add('social',2); add('leadership',1); }
      if(answerIndex===3){ add('practical',2); add('research',1); }
      break;
    case 3:
      if(answerIndex===0){ add('tech',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('business',1); }
      if(answerIndex===3){ add('leadership',2); add('practical',1); }
      break;
    case 4:
      if(answerIndex===0){ add('logical',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('leadership',1); }
      break;
    case 5:
      if(answerIndex===0){ add('tech',2); add('logical',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('research',1); }
      if(answerIndex===3){ add('practical',2); add('business',1); }
      break;
    case 6:
      if(answerIndex===0){ add('logical',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('leadership',1); }
      break;
    case 7:
      if(answerIndex===0){ add('logical',2); add('tech',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('research',1); }
      if(answerIndex===3){ add('practical',2); add('business',1); }
      break;
    case 8:
      if(answerIndex===0){ add('research',2); add('logical',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('business',2); add('leadership',1); }
      break;
    case 9:
      if(answerIndex===0){ add('logical',2); add('tech',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('business',1); }
      break;
    case 10:
      if(answerIndex===0){ add('research',2); add('logical',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('leadership',1); }
      if(answerIndex===3){ add('practical',2); add('business',1); }
      break;
    case 11:
      if(answerIndex===0){ add('logical',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('leadership',1); }
      break;
    case 12:
      if(answerIndex===0){ add('logical',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('business',1); }
      break;
    case 13:
      if(answerIndex===0){ add('research',2); add('logical',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('research',1); }
      if(answerIndex===3){ add('practical',2); add('business',1); }
      break;
    case 14:
      if(answerIndex===0){ add('logical',2); add('tech',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('leadership',1); }
      break;
    case 15:
      if(answerIndex===0){ add('logical',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('leadership',1); }
      if(answerIndex===3){ add('practical',2); add('business',1); }
      break;
    case 16:
      if(answerIndex===0){ add('logical',2); add('tech',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('leadership',1); }
      break;
    case 17:
      if(answerIndex===0){ add('logical',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('business',1); }
      if(answerIndex===3){ add('practical',2); add('leadership',1); }
      break;
    case 18:
      if(answerIndex===0){ add('logical',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('business',1); }
      break;
    case 19:
      if(answerIndex===0){ add('logical',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('leadership',1); }
      break;
    case 20:
      if(answerIndex===0){ add('research',2); add('logical',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('business',2); add('leadership',1); }
      break;
    case 21:
      if(answerIndex===0){ add('logical',2); add('tech',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('research',1); }
      if(answerIndex===3){ add('practical',2); add('leadership',1); }
      break;
    case 22:
      if(answerIndex===0){ add('logical',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('business',1); }
      break;
    case 23:
      if(answerIndex===0){ add('logical',2); add('tech',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('leadership',1); }
      break;
    case 24:
      if(answerIndex===0){ add('logical',2); add('research',1); }
      if(answerIndex===1){ add('creative',2); add('media',1); }
      if(answerIndex===2){ add('social',2); add('health',1); }
      if(answerIndex===3){ add('practical',2); add('leadership',1); }
      break;
    default:
      break;
  }


  traitKeys.forEach(k => { if(traits[k] < 0) traits[k] = 0; });
}

function loadQues(){
  const curRound = quizData[roundIndex];
  const curQues = curRound.questions[quesIndex];

  if (roundTitle) roundTitle.textContent = `Round ${roundIndex+1}: ${curRound.round}`;
  if (questionEl) questionEl.textContent = curQues.q;
  if (!answersDiv) return;

  answersDiv.innerHTML = '';

  curQues.answers.forEach((ans,i) => {
    const btn = document.createElement('button');
    btn.className = 'option_btn';
    btn.type = 'button';
    btn.textContent = ans;

    // restore previous selection
    const prev = answersChosen[globalIndex(roundIndex, quesIndex)];
    if (prev !== undefined && prev === i) btn.classList.add('selected');

    btn.addEventListener('click', () => {
      answersChosen[globalIndex(roundIndex, quesIndex)] = i;
      document.querySelectorAll('.option_btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });

    answersDiv.appendChild(btn);
  });

  updateBar();
}

// ---------------------------
// Next button logic (handles last question)
if (nextButton) {
  nextButton.addEventListener('click', () => {
    const gIndex = globalIndex(roundIndex, quesIndex);
    if (answersChosen[gIndex] === undefined) {
      alert('Please select an answer before continuing.');
      return;
    }

    // if last question -> compute & redirect
    if (roundIndex === quizData.length - 1 && quesIndex === 4) {
      computeResults();
      return;
    }

    // move to next question
    if (quesIndex < 4) {
      quesIndex++;
    } else {
      quesIndex = 0;
      roundIndex++;
    }

    loadQues();
  });
}

// ---------------------------
// computeResults() - single, final implementation
function computeResults(){
  // reset trait accumulators
  traitKeys.forEach(k => traits[k] = 0);

  // apply trait rules for every answered question
  for (let r = 0; r < quizData.length; r++){
    for (let q = 0; q < 5; q++){
      const g = globalIndex(r, q);
      const ans = answersChosen[g];
      if (ans === undefined) continue;
      applyTraitRules(g, ans);
    }
  }

  // prepare sorted trait array
  const traitArray = Object.entries(traits)
    .map(([k,v]) => ({ key: k, score: v }))
    .sort((a,b) => b.score - a.score);

  // career scoring
  const careerScores = careers.map((c, idx) => {
    const p = careerPrimaryTrait[idx];
    const pKey = traitKeys[p];
    let score = (traits[pKey] || 0) * 12;
    traitKeys.forEach((tk, ti) => {
      if (ti === p) return;
      const sim = (Math.abs(ti - p) <= 2) ? 0.6 : 0.25;
      score += (traits[tk] || 0) * sim;
    });
    return { career: c, score: Math.round(score * 10) / 10 };
  });

  careerScores.sort((a,b) => b.score - a.score);
  const top3 = careerScores.slice(0,3);

  // confidence (gap method)
  const topScore = top3[0] ? top3[0].score : 0;
  const secondScore = top3[1] ? top3[1].score : 0;
  let confidence = 0;
  if (topScore <= 0) confidence = 10;
  else {
    confidence = Math.round(((topScore - secondScore) / Math.max(topScore,1)) * 100);
    if (confidence < 15) {
      const avg = careerScores.reduce((s,x) => s + x.score, 0) / careerScores.length;
      confidence = Math.round((topScore / Math.max(avg,1)) * 15);
    }
    confidence = Math.max(8, Math.min(confidence, 98));
  }

  // topTraits for report (match structure report.js expects)
  const topTraits = traitArray.slice(0,3).map(t => ({ trait: t.key, score: t.score }));

  // topCareers as array of names (report.js uses array of strings)
  const topCareerNames = top3.map(x => x.career);

  // explanation text
  const main = traitArray[0] ? traitArray[0].key : 'balanced';
  const second = traitArray[1] ? traitArray[1].key : 'varied';
  const third = traitArray[2] ? traitArray[2].key : 'mixed';
  const explanation = `You show strong ${main} tendencies with secondary strengths in ${second} and ${third}. These patterns match careers relying on those strengths.`;

  // roadmap: combine simple roadmap lines for top 3
  function roadmapForCareer(name){
    const idx = careers.indexOf(name);
    const t = careerPrimaryTrait[idx];
    switch(t){
      case 0: case 6: return 'Learn fundamentals, build projects, practise problem solving, contribute to simple real tasks.';
      case 1: case 9: return 'Build a portfolio, learn visual tools, create short pieces regularly, publish your work online.';
      case 2: case 8: return 'Gain people-focused experience, practise communication, take short relevant courses, volunteer to help others.';
      case 3: case 4: case 7: return 'Practice project & time management, run small projects, learn basic business tools like Excel and planning.';
      case 5: return 'Practice research methods, write short reports, read primary sources, and document what you learn.';
      default: return 'Build foundational skills and network in the field.';
    }
  }
  const roadmap = topCareerNames.map(n => `• ${n}: ${roadmapForCareer(n)}`).join('\n\n');

  // Save results into localStorage for report page
  const finishTime = new Date().toLocaleString();
  const resultsToSave = {
    traits: topTraits,
    topCareers: topCareerNames,
    explanation: explanation,
    roadmap: roadmap,
    quizStart: quizStartTime,
    quizEnd: finishTime,
    confidence: confidence
  };
  localStorage.setItem('quizResults', JSON.stringify(resultsToSave));

  // redirect to report page
  window.location.href = 'report.html';
}

// ---------------------------
// Initialize
loadQues();
