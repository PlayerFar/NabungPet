import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Question() {
    const navigate = useNavigate();
    const questions = [
      "Hobi kamu apah?",
      "Makan baleng apahh?",
      "Cuka cama aku gak?",
      "Pulang free gak?",
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);

    function nextQuestion() {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion((prev) => prev + 1)
        } else {
            navigate("/");
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center px-6 py-10">
            <p>
                {currentQuestion + 1} from {questions.length} questions
            </p>
            <h1 className="text-3xl font-bold underline italic">
                {questions[currentQuestion]}
            </h1>

            <div className="w-full max-w-md">
                <button onClick={nextQuestion}
                className="w-full bg-blue-400 hover:bg-blue-500 active:scale-[0.98] text-white font-semibold text-lg py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-200">
                    {currentQuestion === questions.length - 1 ? "Finish" : "Continue"}
                </button>
            </div>
        </div>
    );

}