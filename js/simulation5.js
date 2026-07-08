function evaluateSolution(){

const selected=[];

document.querySelectorAll("input:checked").forEach(box=>{

selected.push(box.value);

});

const required=["Research","Marketing","Operations"];

const correct=required.every(p=>selected.includes(p));

const result=document.getElementById("result");

if(correct){

result.innerHTML=`

<div class="success">

<h2>

🎉 Excellent Leadership Decision

</h2>

<p>

You identified the correct Pods.

</p>

<h3>

Recommended Workflow

</h3>

<ol>

<li>Research gathers market insights.</li>

<li>Marketing creates the campaign.</li>

<li>Operations coordinates execution.</li>

</ol>

<br>

<h3>

Leadership Readiness

</h3>

<ul>

<li>Organizational Understanding ✔</li>

<li>Strategic Thinking ✔</li>

<li>Collaboration ✔</li>

<li>Decision Making ✔</li>

<li>Leadership Awareness ✔</li>

</ul>

<br>

<h2>

🏆 Competency 1 Completed

</h2>

<p>

You are now ready to unlock

<strong>Competency 2 – Pod Operations & Execution.</strong>

</p>

<button onclick="finish()">

Finish Competency

</button>

</div>

`;

}else{

result.innerHTML=`

<div class="error">

<h2>

Not Quite

</h2>

<p>

Review the business requirements.

Research, Marketing and Operations are essential.

</p>

<button onclick="location.reload()">

Try Again

</button>

</div>

`;

}

}

function finish(){

document.body.innerHTML=`

<div style="font-family:Arial;text-align:center;padding:80px;">

<h1>

🎉 Congratulations

</h1>

<h2>

Competency 1 Completed

</h2>

<br>

<h3>

Leadership Readiness

</h3>

<h1>

88%

</h1>

<br>

<table style="margin:auto;font-size:20px;line-height:2;">

<tr>

<td>Organizational Understanding</td>

<td>94%</td>

</tr>

<tr>

<td>Strategic Thinking</td>

<td>88%</td>

</tr>

<tr>

<td>Collaboration</td>

<td>92%</td>

</tr>

<tr>

<td>Decision Making</td>

<td>86%</td>

</tr>

<tr>

<td>Leadership Awareness</td>

<td>90%</td>

</tr>

</table>

<br><br>

<h2>

🔓 Competency 2 Unlocked

</h2>

<button
onclick="window.location.href='../index.html'">

Return to Dashboard

</button>

</div>

`;

}