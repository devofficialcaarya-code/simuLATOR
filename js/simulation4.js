// Correct Student Journey
const correctJourney = [
    "Career Discovery",
    "Simulator",
    "Certification",
    "Pod Assignment",
    "Operations"
];

// Stores the learner's selected journey
let selectedJourney = [];

// Render shuffled journey cards
function renderChoices() {

    const choices = document.getElementById("choices");
    choices.innerHTML = "";

    const shuffled = [...correctJourney].sort(() => Math.random() - 0.5);

    shuffled.forEach(stage => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerText = stage;

        card.onclick = function () {

            addStep(stage, card);

        };

        choices.appendChild(card);

    });

}

// Add selected stage
function addStep(stage, card) {

    if (selectedJourney.includes(stage)) return;

    selectedJourney.push(stage);

    card.style.opacity = "0.5";

    const li = document.createElement("li");

    li.innerText = stage;

    document.getElementById("journey").appendChild(li);

}

// Reset Journey
function resetJourney() {

    selectedJourney = [];

    document.getElementById("journey").innerHTML = "";

    document.getElementById("feedback").innerHTML = "";

    renderChoices();

}

// Validate Journey
function checkJourney() {

    const feedback = document.getElementById("feedback");

    const isCorrect =
        JSON.stringify(selectedJourney) === JSON.stringify(correctJourney);

    if (isCorrect) {

        feedback.innerHTML = `

        <div class="success">

            <h2>🎉 Excellent!</h2>

            <p>

            You arranged the complete student journey correctly.

            </p>

            <br>

            <h3>Student Journey</h3>

            <ol>

                <li>Career Discovery</li>

                <li>Simulator</li>

                <li>Certification</li>

                <li>Pod Assignment</li>

                <li>Operations</li>

            </ol>

            <br>

            <p>

            Why should students complete the simulator before joining a Pod?

            </p>

            <textarea
                id="reflection"
                placeholder="Write your reflection..."
                style="width:100%;height:120px;padding:15px;margin-top:15px;">
            </textarea>

            <br><br>

            <button onclick="completeSimulation()">

                Complete Simulation

            </button>

        </div>

        `;

    } else {

        feedback.innerHTML = `

        <div class="error">

            <h2>❌ Not Quite</h2>

            <p>

            The recommended student journey is:

            </p>

            <ol>

                <li>Career Discovery</li>

                <li>Simulator</li>

                <li>Certification</li>

                <li>Pod Assignment</li>

                <li>Operations</li>

            </ol>

            <br>

            <p>

            Students first understand opportunities,
            then learn through simulations,
            gain certifications,
            join a Pod,
            and finally work on real projects.

            </p>

            <br>

            <button onclick="resetJourney()">

                Try Again

            </button>

        </div>

        `;

    }

}

// Completion Screen
function completeSimulation() {

    document.body.innerHTML = `

    <div style="
        font-family:Arial;
        text-align:center;
        padding:80px;
        background:#f5f7fb;
        min-height:100vh;
    ">

        <h1>🎉 Simulation 4 Completed</h1>

        <br>

        <h2>+50 XP Earned</h2>

        <br>

        <p>

        You now understand the complete student journey inside Caarya.

        </p>

        <br>

        <h3>Leadership Readiness Increased</h3>

        <br>

        <button
            style="
                padding:15px 30px;
                border:none;
                background:#2563eb;
                color:white;
                border-radius:8px;
                cursor:pointer;
                font-size:16px;
            "
            onclick="window.location.href='simulation5.html'">

            Continue to Simulation 5 →

        </button>

    </div>

    `;

}

// Initialize the activity
renderChoices();