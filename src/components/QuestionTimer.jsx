import { useState, useEffect} from "react";
export default function QuestionTimer({timeOut, onTimeOut}) {
    const [remainingTime, setRemainingTime] = useState(timeOut); // 30 seconds for each question

    useEffect(() => {
        console.log("time out duoc goi");
         const timeoutId = setTimeout(onTimeOut,timeOut)
        return () => {
            console.log("clear timeout duoc goi");
            clearTimeout(timeoutId);
        }
    }, [timeOut, onTimeOut]);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setRemainingTime(prev => prev - 100);
        }, 100);
        return () => {
            clearInterval(intervalId);
        }
    },[]);

    return (
        <>
        <progress value={remainingTime} max={timeOut}></progress>
            
        </>
    );
}