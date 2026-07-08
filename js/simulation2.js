const podData = {

Research:{

mentor:"Research helps Caarya make informed decisions.",

title:"Research Pod",

description:`
<h3>Research Pod</h3>

<p><strong>Responsibilities</strong></p>

<ul>

<li>Conduct market research</li>

<li>Competitor analysis</li>

<li>Student surveys</li>

<li>Business research reports</li>

</ul>

<p><strong>Works closely with:</strong> Marketing, Consulting</p>

`
},

Marketing:{

mentor:"Marketing creates awareness and drives engagement.",

title:"Marketing Pod",

description:`
<h3>Marketing Pod</h3>

<ul>

<li>Marketing campaigns</li>

<li>Content strategy</li>

<li>Brand growth</li>

<li>Student outreach</li>

</ul>

<p><strong>Works closely with:</strong> PR, Design</p>

`
},

Operations:{

mentor:"Operations ensures everything runs smoothly.",

title:"Operations Pod",

description:`
<h3>Operations Pod</h3>

<ul>

<li>Manage Pods</li>

<li>Track execution</li>

<li>Weekly meetings</li>

<li>Documentation</li>

</ul>

<p><strong>Works closely with:</strong> Every Pod</p>

`
},

PR:{

mentor:"PR manages relationships and communication.",

title:"PR Pod",

description:`
<h3>Public Relations Pod</h3>

<ul>

<li>Brand communication</li>

<li>External partnerships</li>

<li>Events</li>

<li>Community building</li>

</ul>

`
},

Consulting:{

mentor:"Consulting solves business problems for clients.",

title:"Consulting Pod",

description:`
<h3>Consulting Pod</h3>

<ul>

<li>Client projects</li>

<li>Business strategy</li>

<li>Research insights</li>

<li>Execution planning</li>

</ul>

`
},

Design:{

mentor:"Design creates visual experiences.",

title:"Design Pod",

description:`
<h3>Design Pod</h3>

<ul>

<li>Graphic Design</li>

<li>UI/UX</li>

<li>Social creatives</li>

<li>Presentations</li>

</ul>

`
}

};

function showPod(name){

document.getElementById("podInfo").innerHTML=podData[name].description;

document.getElementById("mentor").innerHTML=podData[name].mentor;

}

function goQuiz(){
document.getElementById("nextButton").style.display = "none";

document.getElementById("screenTitle").innerHTML="Knowledge Check";

document.getElementById("mentor").innerHTML="Let's see what you've learned.";

document.getElementById("content").innerHTML=`

<h2>

Which Pod is primarily responsible for managing weekly operations?

</h2>

<br>

<button class="quizBtn" onclick="answer(false)">Marketing</button>

<button class="quizBtn" onclick="answer(false)">Research</button>

<button class="quizBtn" onclick="answer(true)">Operations</button>

<button class="quizBtn" onclick="answer(false)">Design</button>

<br><br>

<div id="feedback"></div>

`;

}

function answer(correct){

const feedback=document.getElementById("feedback");

if(correct){

feedback.innerHTML=`

<div style="padding:20px;background:#dcfce7;border-radius:10px;">

<h3 style="color:green;">

✅ Correct!

</h3>

<p>

Operations manages planning, execution, documentation and weekly tracking.

</p>

<br>

<button onclick="reflection()">

Continue

</button>

</div>

`;

}else{

feedback.innerHTML=`

<div style="padding:20px;background:#fee2e2;border-radius:10px;">

<h3 style="color:red;">

❌ Incorrect

</h3>

<p>

Think about which Pod manages execution and coordination.

</p>

</div>

`;

}

}

function reflection(){

document.getElementById("screenTitle").innerHTML="Reflection";

document.getElementById("mentor").innerHTML="Reflection helps reinforce learning.";

document.getElementById("content").innerHTML=`

<h2>

Reflection

</h2>

<p>

Why is collaboration between Pods important?

</p>

<textarea

style="width:100%;height:150px;margin-top:20px;padding:15px;"

placeholder="Write your thoughts...">

</textarea>

<br><br>

<button onclick="completeSimulation()">

Submit Reflection

</button>

`;

}

function completeSimulation(){

document.getElementById("screenTitle").innerHTML="Simulation Complete";

document.getElementById("mentor").innerHTML="Excellent work!";

document.getElementById("content").innerHTML=`

<div style="text-align:center;padding:40px;">

<h1>

🎉 Simulation Completed

</h1>

<br>

<h2>

+50 XP Earned

</h2>

<br>

<p>

You now understand the responsibilities of every Pod within the Caarya ecosystem.

</p>

<br>

<button onclick="window.location.href='simulation3.html'">

Continue to Simulation 3 →

</button>

</div>

`;

}