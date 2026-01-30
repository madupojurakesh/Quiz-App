import React from "react";
export default function QuestionList({question,options,handleClick,currentAnswer}){
    return(
        <div>
            <h2>{question}</h2>
            <ul>
                {options.map((Option,index)=>(
                    <li key={index} onClick={()=>handleClick(Option)}className={currentAnswer=== Option ? 'selected' : ''}>{Option}</li>
                ))}
            </ul>
        </div>
    )
}