function checkPods(){

const checked=[];

document.querySelectorAll("input[type='checkbox']:checked").forEach(box=>{

checked.push(box.value);

});

const feedback=document.getElementById("feedback");

const required=["Research","Marketing","Operations"];

const correct=required.every(p=>checked.includes(p));

if(correct){

feedback.innerHTML=`

<div class="success">

<h2>✅ Great Decision!</h2>

<p>

The selected Pods can collectively handle research,
marketing execution, and operational coordination.

</p>

<br>

<button onclick="workflow()">

Continue

</button>

</div>

`;

}else{

feedback.innerHTML=`

<div class="error">

<h2>❌ Not Quite</h2>

<p>

Think about which Pods are essential to execute the startup's requirements.

Hint:

Research, Marketing and Operations are all needed.

</p>

</div>

`;

}

}

function workflow(){

document.getElementById("mentor").innerHTML="Now arrange the workflow.";

document.getElementById("content").innerHTML=`

<h2>

Correct Workflow

</h2>

<p>

Arrange these steps mentally before checking the answer.

</p>

<ol>

<li>Research Pod gathers insights</li>

<li>Marketing prepares campaigns</li>

<li>Operations coordinates execution</li>

</ol>

<br>

<button onclick="reflection()">

Continue

</button>

`;

}

function reflection(){

document.getElementById("mentor").innerHTML="Reflection reinforces learning.";

document.getElementById("content").innerHTML=`

<h2>

Reflection

</h2>

<p>

Why is collaboration between Pods important for client success?

</p>

<textarea

style="width:100%;height:160px;padding:15px;margin-top:20px;"

placeholder="Write your answer here...">

</textarea>

<br><br>

<button onclick="completeSimulation()">

Submit Reflection

</button>

`;

}

function completeSimulation(){

document.getElementById("mentor").innerHTML="Excellent work!";

document.getElementById("content").innerHTML=`

<div style="text-align:center;padding:40px;">

<h1>

🎉 Simulation Complete

</h1>

<br>

<h2>

+50 XP Earned

</h2>

<br>

<p>

You now understand how multiple Pods collaborate to deliver value.

</p>

<br>

<button onclick="window.location.href='simulation4.html'">

Continue to Simulation 4 →

</button>

</div>

`;

}