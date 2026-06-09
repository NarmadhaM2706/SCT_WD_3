const questions = [

{
type:"single",
question:"Which planet is known as the Red Planet?",
options:["Earth","Mars","Venus","Jupiter"],
answer:"Mars"
},

{
type:"multi",
question:"Select Programming Languages",
options:["JavaScript","HTML","Python","CSS"],
answer:["JavaScript","Python"]
},

{
type:"fill",
question:"HTML stands for ______ Markup Language",
answer:"HyperText"
},

{
type:"single",
question:"Which company created Java?",
options:["Microsoft","Sun Microsystems","Google","Apple"],
answer:"Sun Microsystems"
}

];

let currentQuestion=0;
let score=0;
let selected=[];

const questionEl=document.getElementById("question");
const answersEl=document.getElementById("answers");
const fillInput=document.getElementById("fillInput");
const nextBtn=document.getElementById("nextBtn");
const progressBar=document.getElementById("progressBar");

let time=15;
let timer;

function startTimer(){

clearInterval(timer);

time=15;

document.getElementById("timer").textContent=time;

timer=setInterval(()=>{

time--;

document.getElementById("timer").textContent=time;

if(time===0){

clearInterval(timer);

nextQuestion();

}

},1000);

}

function loadQuestion(){

startTimer();

selected=[];

const q=questions[currentQuestion];

questionEl.textContent=q.question;

answersEl.innerHTML="";

fillInput.style.display="none";

if(q.type==="single"){

q.options.forEach(option=>{

const div=document.createElement("div");

div.classList.add("option");

div.textContent=option;

div.onclick=()=>{

document
.querySelectorAll(".option")
.forEach(el=>el.classList.remove("selected"));

div.classList.add("selected");

selected=[option];

};

answersEl.appendChild(div);

});

}

if(q.type==="multi"){

q.options.forEach(option=>{

const div=document.createElement("div");

div.classList.add("option");

div.textContent=option;

div.onclick=()=>{

div.classList.toggle("selected");

if(selected.includes(option))
selected=selected.filter(x=>x!==option);
else
selected.push(option);

};

answersEl.appendChild(div);

});

}

if(q.type==="fill"){

fillInput.style.display="block";

}

progressBar.style.width=
((currentQuestion)/questions.length)*100+"%";

}

function nextQuestion(){

checkAnswer();

currentQuestion++;

if(currentQuestion>=questions.length){

showResult();
return;

}

loadQuestion();

}

function checkAnswer(){

const q=questions[currentQuestion];

if(q.type==="single"){

if(selected[0]===q.answer)
score++;

}

if(q.type==="multi"){

if(
JSON.stringify(selected.sort())===
JSON.stringify(q.answer.sort())
){
score++;
}

}

if(q.type==="fill"){

if(
fillInput.value.trim().toLowerCase()===
q.answer.toLowerCase()
){
score++;
}

}

}

function showResult(){

clearInterval(timer);

document.querySelector(".quiz-container")
.innerHTML=`

<h1>🎉 Quiz Completed!</h1>

<h2>Your Score</h2>

<h1>${score}/${questions.length}</h1>

<button onclick="location.reload()">
Play Again
</button>

`;

}

nextBtn.addEventListener("click",nextQuestion);

loadQuestion();