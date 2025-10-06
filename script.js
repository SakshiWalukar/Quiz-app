 

const questions = [
  // HTML
    {
        question: "1.Which organization defines Web standards?",
        options: ["W3C", "ISO", "IEEE", "IETF"],
        correct: "W3C",
        category: "HTML & CSS"
    },
    {
        question: "2.What does HTML stand for?",
        options: ["HyperText Markup Language", "HighText Markup Language", "HyperText Multi Language", "None of the above"],
        correct: "HyperText Markup Language",
        category: "HTML & CSS"
    },
    {
        question: "3.Which tag is used to create a hyperlink in HTML?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correct: "<a>",
        category: "HTML & CSS"
    },
    {
        question: "4.Which CSS property controls the text size",
        options: ["font-size", "text-style", "font-style", "text-size"],
        correct: "font-size",
        category: "HTML & CSS"
    },
    {
        question: "5.Which property is used to change the font of an element in CSS",
        options: ["font-weight", "font-style", "text-style", "font-style"],
        correct: "font-size",
        category: "HTML & CSS"
    },
    // React.js
     {
        question: "1.Which of the following command is used to create react-js-app ?",
        options: ["npx create-react-app appname", "npm install create-react-app", "npx install create-react-app -g", "install - l create-react-app"],
        correct: "npx create-react-app appname",
        category: "React.js"
    },
    {
        question: "In React.js which one of the following is used to create a class for Inheritance ?",
        options: ["Create", "Extends", "Inherits", "Delete"],
        correct: "Extends",
        category: "React.js"
    },
    {
        question: "3.What is the default port number in which the application run ?",
        options: ["3000", "8080", "5000", "3030"],
        correct: "3000",
        category: "React.js"
    },
    {
        question: "4.Which of the following valid component return type of React ?",
        options: ["2", "5", "1", "3"],
        correct: "1",
        category: "React.js"
    },
    {
        question: "5.What is the virtual DOM in React?",
        options: ["A copy of the real DOM that React uses to optimize updates", "A database for storing data", "A server-side rendering app", "A debugging tool"],
        correct: "A copy of the real DOM that React uses to optimize updates",
        category: "React.js"
    },
    // Node.js
     {
        question: "1.Which of the following is a valid HTTP method?",
        options: ["get", "post", "put", "All of the above"],
        correct: "All of the above",
        category: "Node.js"
    },
    {
        question: "Which node module is used for zip and unzip functionalities? ?",
        options: ["ZLIB", "buffer", "crypto", "dgram"],
        correct: "ZLIB",
        category: "Node.js"
    },
    {
        question: "3.Which node module is used to handle binary data??",
        options: ["binary", "buffer", "5000", "3030"],
        correct: "buffer",
        category: "Node.js"
    },
    {
        question: "4.Which node module is used to serve static resources in NodeJS?",
        options: ["static", "node-static", "http", "None of the above"],
        correct: "node-static",
        category: "Node.js"
    },
    {
        question: "5.Which NodeJS object specifies the name of the directory which contains the code?",
        options: ["_dirname", "buffer", "_filename", "None of the above"],
        correct: "_dirname",
        category: "Node.js"
    },
  // MongoDB
    {
        question: "1.The data model available within MongoDB allows us to represent ___.",
        options: ["Hierarchical relationships", "Able to handle complex structures", "Both A. and B.", "None of the mentioned above"],
        correct: "Both A and B",
        category: "MongoDB"
    },
    {
        question: "2.A record in MongoDB is a ___.",
        options: ["Document", "Table", "Application", "None of the mentioned above"],
        correct: "Document",
        category: "MongoDB"
    },
    {
        question: "3.MongoDB stores documents in ___.",
        options: ["Store", "Collections", "Indexes", "None of the mentioned above"],
        correct: "Collections",
        category: "MongoDB"
    },
    {
        question: "4. The Collections screen ___ the existing collections.?",
        options: ["Lists", "Packages", "Network", "None of the above"],
        correct: "Lists",
        category: "MongoDB"
    },
    {
        question: "5. The Collections screen displays ___ for each collection in the selected database.",
        options: ["Collection name", "Number of documents in the collection", "Both A. and B.", "None of the above"],
        correct: " Both A. and B.",
        category: "MongoDB"
    }  
]

  
let username = "";
let category = "";
let questionCount = 0;
let categoryQuestions = [];
let score = 0;

function getName(event){
    username = document.getElementById('name-input').value;
    document.getElementById('message').innerText = `Hello, ${username} you can start the quiz now`;
    event.preventDefault();
}

function startQuiz(event){
    if(username == "") {
        alert('Enter your name first');
        return false;
    }
    category = event.target.value;

    questionCount = 0;
    score = 0; 

    document.getElementById('quiz-container').innerHTML = "";

    const quiz = `
    <h1>${category}</h1>
    <div id="question-container"></div>
    <div id="option-container"></div>
    <p id="score-display">Score: 0</p>
    <button id="next-btn" onclick="nextQuestion()">Next Question</button>
    `

    document.getElementById('quiz-container').innerHTML = quiz;
    displayQuestion(questionCount);
}

function displayQuestion(questionCount){
    document.getElementById('question-container').innerHTML = "";

    categoryQuestions = questions.filter((question)=>{
        return question.category == category;
    });
   
    document.getElementById('question-container').innerHTML = categoryQuestions[questionCount].question;

    displayOptions(categoryQuestions, questionCount);
}

function displayOptions(categoryQuestions, questionCount){
    document.getElementById('option-container').innerHTML = "";

    categoryQuestions[questionCount].options.map((opt) => {
        const option = document.createElement('button');
        option.innerText = opt;
        option.classList.add("option-btn");

        
        option.addEventListener("click", () => {
            const allOptions = document.querySelectorAll(".option-btn");
            allOptions.forEach(btn => btn.disabled = true);

            if (opt === categoryQuestions[questionCount].correct) {
                option.style.backgroundColor = "green";
                option.style.color = "white";
                score++; 
                document.getElementById("score-display").innerText = `Score: ${score}`;
            } else {
                option.style.backgroundColor = "red";
                option.style.color = "white";

                
                allOptions.forEach(btn => {
                    if (btn.innerText === categoryQuestions[questionCount].correct) {
                        btn.style.backgroundColor = "green";
                        btn.style.color = "white";
                    }
                });
            }
        });

        option.addEventListener("mouseover", () => {
            if (opt === categoryQuestions[questionCount].correct && !option.disabled) {
                option.style.backgroundColor = "#90ee90"; 
            }
        });

        option.addEventListener("mouseout", () => {
            if (!option.disabled) {
                option.style.backgroundColor = "";
            }
        });

        document.getElementById('option-container').appendChild(option);
    });
}

function nextQuestion() {
    questionCount++;
    if (questionCount < categoryQuestions.length) {
        displayQuestion(questionCount);
    } else {
        showResult();
    }
}


function showResult() {
    document.getElementById('quiz-container').innerHTML = `
        <h2>Quiz Finished 🎉</h2>
        <p>Well done, <strong>${username}</strong>!</p>
        <p>Your final score is <strong>${score}</strong> out of ${categoryQuestions.length}</p>
        <button onclick="restartQuiz()">Play Again</button>
    `;
}


function restartQuiz() {
  location.reload();  
}

