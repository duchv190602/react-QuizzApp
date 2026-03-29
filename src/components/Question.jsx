import QuestionTimer from "./QuestionTimer";
import Answer from "./Answer";

export default function Question({questionText,answers,selectedAnswer,answerState,onSelectAnswer,onSkipAnswer }) {
    return (
        <>
            <div id="question">
                    <QuestionTimer  timeOut={10000} onTimeOut={onSkipAnswer} />
                    <h2>{questionText}</h2>
                    <Answer 
                   
                    answers= {answers}
                    selectedAnswer={selectedAnswer}
                    answerState={answerState}
                    onSelect={onSelectAnswer}
                    />
                </div>
        </>
    );
}