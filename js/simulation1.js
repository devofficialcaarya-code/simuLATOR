const screens = [
{
title: "Welcome",
mentor: "Welcome! You'll begin your leadership journey.",
html: `
    <h3>Welcome to Caarya Leadership Simulator</h3>
    <p>You have been appointed as a <strong>Pod Executive Lead</strong>.</p>
    <p>In this simulation, you'll discover why Caarya exists and how its mission shapes every Pod.</p>
`
},

{
title: "Why Caarya Exists",
mentor: "Every great organization starts with a purpose.",
html: `
    <h3>Why Caarya Exists</h3>

    <p>
        Caarya exists to bridge the gap between learning and real-world execution.
    </p>

    <p>
        Instead of only learning theory, students solve real business challenges,
        collaborate in Pods, and build practical leadership experience.
    </p>
`
},

{
title: "Vision & Mission",
mentor: "Vision inspires. Mission guides every decision.",
html: `
<h3>Vision</h3>

<div class="option">
    <strong>Create India's most execution-driven student ecosystem.</strong>
</div>

<h3 style="margin-top:30px;">Mission</h3>

<div class="option">
    <strong>
    Enable students to learn by solving real business problems through Pods.
    </strong>
</div>
`
},

{
title: "Decision Challenge",
mentor: "Think like a future Pod Executive Lead.",

html: `
<h3>Decision Challenge</h3>

<p>

What do you think is Caarya's biggest responsibility?

</p>

<div class="option" onclick="answer(false,this)">
Generate Revenue
</div>

<div class="option" onclick="answer(true,this)">
Develop student capability through real work
</div>

<div class="option" onclick="answer(false,this)">
Increase social media followers
</div>

<div class="option" onclick="answer(false,this)">
Build more Pods
</div>

<div id="feedback"></div>
`
},

{
title: "Reflection",

mentor: "Take a moment to reflect on what you've learned.",

html: `
<h3>Reflection</h3>

<p>

What does Caarya's mission mean to you as a future Pod Executive Lead?

</p>

<textarea
placeholder="Write your thoughts here..."></textarea>
`
},

{
title:"Simulation Complete",

mentor:"Excellent work! You've completed your first simulation.",

html:`

<h2>🎉 Congratulations!</h2>

<p>

You have successfully completed
<strong>Simulation 1</strong>

</p>

<br>

<h3>+50 XP Earned</h3>

<p>

You now understand why Caarya exists and how its mission influences every Pod.

</p>

<br>

<button onclick="window.location.href='simulation2.html'">

Continue to Simulation 2 →

</button>

`

}

];

let current = 0;

const title = document.getElementById("title");

const content = document.getElementById("content");

const mentor = document.getElementById("mentorText");

const bar = document.getElementById("bar");

const percent = document.getElementById("percent");

const xp = document.getElementById("xp");

function render() {

title.innerText = screens[current].title;

content.innerHTML = screens[current].html;

mentor.innerText = screens[current].mentor;

let progress = ((current + 1) / screens.length) * 100;

bar.style.width = progress + "%";

percent.innerText = Math.round(progress) + "%";

document.getElementById("backBtn").disabled = current === 0;

document.getElementById("nextBtn").innerText =
current === screens.length - 1 ? "Finish" : "Next";

if(current === screens.length - 1){

xp.innerText = "50";

}

}

document.getElementById("nextBtn").addEventListener("click",()=>{

if(current < screens.length-1){

current++;

render();

}
else{

alert("Competency 1 - Simulation 1 Completed!");

}

});

document.getElementById("backBtn").addEventListener("click",()=>{

if(current>0){

current--;

render();

}

});

window.answer = function(correct,element){

document.querySelectorAll(".option").forEach(card=>{

card.style.background="white";

});

element.style.background = correct ? "#dcfce7" : "#fee2e2";

const feedback = document.getElementById("feedback");

if(correct){

feedback.innerHTML = `
<p style="color:green; margin-top:20px;">

✅ Correct!

<br><br>

Caarya's primary responsibility is to develop student capability by providing
real-world execution opportunities through Pods.

</p>
`;

}else{

feedback.innerHTML = `
<p style="color:red; margin-top:20px;">

❌ Not quite.

<br><br>

Revenue and Pod growth are important, but they support the core mission.

Caarya exists to develop students through meaningful execution experiences.

</p>
`;

}

}

render();