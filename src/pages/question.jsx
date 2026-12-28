/* Questions Pages
 active just when users do a register account or first login
*/

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Question() {
    const navigate = useNavigate();
    const questions = [
        { question:"Hobi kamu apah?", option:["Makan", "Minum"]},
        { question:"Makan baleng apahh?", option:["Baso","Mih"]},
        { question:"Nabungnya mau kapan", option:["1 hari","3 hari","5 hari", "1 minggu"]},
        { question:"Pulang free gak?", option:["Gas Raven","bobo","MenDota"]}
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");

    const [answers, setAnswers] = useState([]);
    
    function nextQuestion() {
        if (!selectedAnswer) {
            alert("Please select an answer!");
            return;
        }
    
        const updatedAnswers = [...answers, selectedAnswer];
        setAnswers(updatedAnswers);
    
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion((prev) => prev + 1);
            setSelectedAnswer("");
        } else {
            console.log("All answers:", updatedAnswers);
            // Save updatedAnswers to Supabase here
            navigate("/");
        }
    }

    return (
        <div className="min-h-screen flex flex-col items-center px-6 py-10 justify-between">
            
            <div className="flex-1 flex flex-col justify-center items-center mb-50">
              <p className="font-display">{currentQuestion + 1} from {questions.length} questions</p>
              <h1 className="text-3xl font-display font-bold text-[#537D8D]">
                  {questions[currentQuestion].question}
              </h1>
              <div className="flex flex-wrap justify-center gap-3 mt-6 w-full">
                  {questions[currentQuestion].option.map((opts) => (
                    <button
                      key={opts}
                      onClick={() => setSelectedAnswer(opts)}
                      className={`font-display flex-1 basis-32 px-5 py-4 border-2 font-semibold text-lg rounded-xl shadow-md transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                        selectedAnswer === opts
                          ? "border-[#537D8D] bg-blue-50 text-[#38bef8]"
                          : "border-slate-200 bg-white hover:border-blue-400"
                      }`}
                    >
                      {opts}
                    </button>
                  ))}
                </div>
            </div>

            <div className="w-full max-w-md mb-10">
                <button onClick={nextQuestion}
                className="font-display w-full bg-[#38bef8] hover:bg-blue-500 active:scale-[0.98] text-white font-semibold text-lg py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-200 border-b-2 active:border-b-0 active:translate-y-1">
                    {currentQuestion === questions.length - 1 ? "Finish" : "Continue"}
                </button>
            </div>
        </div>
    );

}