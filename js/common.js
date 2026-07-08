document
.getElementById("startButton")
.addEventListener("click",()=>{

document.body.innerHTML=`

<div class="loading-screen">

<h1>

Preparing Simulation...

</h1>

<div class="loader"></div>

<p>

Loading Competency 1

</p>

</div>

`;

setTimeout(()=>{

window.location.href="simulations/simulation1.html";

},2500);

});