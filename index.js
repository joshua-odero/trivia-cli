//initialize terminal interface that accepts input and produces output
const readline = require("readline").createInterface({//
  input: process.stdin,
  output: process.stdout,
});

/* 
1. Install a font styling library => npm install chalk@4
2. Initialize terminal output font styling library by assigning it to a variable
*/
const chalk = require("chalk"); //How to use => eg. console.log(chalk.<color>("output"))


//An example of an array of questions for trivia
const questionsAndAnswers = [
  {
    id: 1,
    question: "What is the capital city of Kenya?",
    choices: ["Mombasa", "Chicago", "Nairobi", "New Delhi"],
    correctAnswer: "Nairobi",
  },
  {
    id: 2,
    question: "Which part of the body pumps blood?",
    choices: ["heart", "liver", "lung", "stomach"],
    correctAnswer: "heart",
  },
  {
    id: 3,
    question: "How many planets make up the solar system?",
    choices: ["11", "9", "10", "8"],
    correctAnswer: "8",
  },
];

let triviaStartTime = Date.now(); //Timestamp when launching input/output interface
const triviaTime = 20; //Time one should take to answer all questions

//Function to convert an array into a string separated by commas
function arrayToString(arr) {
  return arr.join(",");
}

//Function to initialize the question. Takes the id of the question and the question object itself
function showQuestionAndValidateAnswer(currentQuestionID,questionObject) {

  if(!questionObject){
    // Check if the next question does not exist

    console.log(chalk.green("You have finished the test!"));
    readline.close(); // End terminal input and output interface
    return; //Terminate showQuestionAndValidateAnswer function
  }

  //readline.question() method initializes a question. Takes the question and a function parameter that excecutes after the user inputs answer
  readline.question(
    `${questionObject.question}\nChoose one of the following:\n\n${arrayToString(
      questionObject.choices)}\n\n`, (userAnswer) => { //Function parameter that excecutes after user inputs answer

      currentQuestionID = questionObject.id; //Access question id
      let nextQuestionID = currentQuestionID + 1; //Access the next quesion's id
      let triviaEndTime = Date.now(); //Timestamp after answering a trivia and pressing ENTER
      let timeTaken = (triviaEndTime - triviaStartTime) / 1000; //Convert microseconds to seconds

      if (userAnswer !== questionObject.correctAnswer) { //Check if the answer provided by the user does not match with question's correct answer

        if(timeTaken > triviaTime){ //Check if time taken to answer the question exceeds the time for the trivia

          console.log(chalk.red(`\nTime is up! This trivia is ${triviaTime} seconds long\n\n`));
          return;

        }

        console.log(chalk.red("\nIncorrect answer!\n\n"));
        showQuestionAndValidateAnswer(nextQuestionID,questionsAndAnswers[nextQuestionID -1]); //Recursive function => Call function to proceed to the next question

      }else{//Check if the answer provided by the user matches with question's correct answer

        if(timeTaken > triviaTime){//Check if time taken to answer the question exceeds the time for the trivia

          console.log(chalk.red(`\nTime is up! This trivia is ${triviaTime} seconds long\n\n`));
          return;

        }

        console.log(chalk.green("\nCorrect answer!\n\n"));
        showQuestionAndValidateAnswer(nextQuestionID,questionsAndAnswers[nextQuestionID -1]); //Recursive function => Call function to proceed to the next question

      }

    }
  );
}

//Loop through the questions using forEach() method
questionsAndAnswers.forEach(questionAndAnswerItem => {

  showQuestionAndValidateAnswer(questionAndAnswerItem.id, questionAndAnswerItem); // Call the function to initialize each question

});


