import QUESTION from "../questions";
import { useCallback, useState } from "react";
import QuizzCompleteImg from "../assets/quiz-complete.png";
import Question from "./Question";
export default function Quizz() {
    const [userAnswer, setUserAnswer] = useState([]);
    const [answerState, setAnswerState] = useState("");
    // const questionIndex = userAnswer.length;
    const questionIndex = answerState === "" ? userAnswer.length : userAnswer.length-1

    const isQuizEnd = questionIndex >= QUESTION.length;

    if (isQuizEnd) {
        return (
            <>
                <div id="summary">
                    <img src={QuizzCompleteImg} alt="Quiz Complete" />
                    <h2>Quiz Complete!</h2>
                </div>
            </>
        );
    }

    //khac
    const handleSelectAnnswer = useCallback(function handleAnswer(answer) {
        //sau khi tra loi xong
        setAnswerState("answered")
        setUserAnswer(prev => [...prev, answer]);

        //set timeout
        setTimeout(() => {
            // so sanh cau tra loi cua nguoi dung voi dap an
            if (answer === QUESTION[questionIndex].answers[0]) {
                setAnswerState("correct");
            } else {
                setAnswerState("wrong");
            }
        }, 1000);

        setTimeout(() => {
            setAnswerState("");
        }, 2000)

    }, [questionIndex]);

    const handleSkipAnswer = useCallback(() => {
        handleSelectAnnswer(null);
    }, [handleSelectAnnswer]);

   

    return (
        <>
            <div id="quiz">
                <Question
                key={questionIndex}
                questionText={QUESTION[questionIndex]?.text}
                answers = {QUESTION[questionIndex].answers}
                selectedAnswer={userAnswer[userAnswer.length - 1]}
                answerState={answerState}
                onSelectAnswer={handleSelectAnnswer}
                onSkipAnswer={handleSkipAnswer}
                /> 

            </div>
        </>
    );
}
