import React, { useState } from 'react'
import QuestionList from './QuestionList';
import "./Quiz.css";

export default function Quiz ()  {
  const questions = [
    {
    question:"what is react?",
    options : ['css framework',"react library","react framework","testing tool"],
    answer:"react library"
    },
    {
      question:"what is 2+2?",
      options:['3','4','5','6'],
      answer:'4'
    }
  ]
    const [currentQuestionIndex, setCurrentQuestionIndex]=useState(0);
    const [currentAnswer, setCurrentAnswer]=useState(null);
    const[score, setscore] = useState(0);
    const handleClick =(Option)=>{
      setCurrentAnswer(Option)
      if(Option === questions[currentQuestionIndex].answer){
        setscore(score+1)
      }
    }
    const handleNextQuestion =()=>{
      setCurrentQuestionIndex(currentQuestionIndex +1);
      setCurrentAnswer(null);
    }
 return (
  <div>
    {currentQuestionIndex < questions.length ?  <div>
      <QuestionList question={questions[currentQuestionIndex].question}
      options={questions[currentQuestionIndex].options} handleClick={handleClick} currentAnswer={currentAnswer}/>
      <button disabled={currentAnswer === null} className={currentAnswer === null ? 'button-disable':'button'}onClick={handleNextQuestion}>Next Question</button>
    </div> :  <div>Your score is {score}</div>}
    
  </div>
 )
}