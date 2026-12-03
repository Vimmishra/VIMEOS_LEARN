import axios from "axios";
import { useState, useEffect, useRef } from "react";

export default function QuizGenerator() {
    const [topic, setTopic] = useState("");
    const [numQuestions, setNumQuestions] = useState(5);
    const [isCustomCount, setIsCustomCount] = useState(false);
    const [quiz, setQuiz] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOptions, setSelectedOptions] = useState({});
    const [score, setScore] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [timer, setTimer] = useState(0);
    const [timerActive, setTimerActive] = useState(false);
    const [showReview, setShowReview] = useState(false);

    const customInputRef = useRef(null);

    const optionLetters = ["A", "B", "C", "D"];
    const presetCounts = [5, 10, 15, 20];

    // Auto-focus the custom input when "Custom" is clicked
    useEffect(() => {
        if (isCustomCount && customInputRef.current) {
            customInputRef.current.focus();
            customInputRef.current.select();
        }
    }, [isCustomCount]);

    // Setup timer when quiz is generated
    useEffect(() => {
        if (quiz.length > 0 && score === null) {
            let initialTime = 0;
            if (quiz.length <= 5) initialTime = 2 * 60;
            else if (quiz.length <= 10) initialTime = 5 * 60;
            else if (quiz.length <= 20) initialTime = 8 * 60;
            else initialTime = 10 * 60;

            setTimer(initialTime);
            setTimerActive(true);
        }
    }, [quiz, score]);

    // Countdown timer
    useEffect(() => {
        if (timerActive && timer > 0) {
            const interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(interval);
        } else if (timer === 0 && timerActive) {
            handleSubmit();
        }
    }, [timer, timerActive]);

    const handlePresetClick = (count) => {
        setIsCustomCount(false);
        setNumQuestions(count);
    };

    const handleCustomToggle = () => {
        setIsCustomCount(true);
        // If current number is a preset, default custom to something neutral like 8, or keep current
        if (presetCounts.includes(numQuestions)) {
            setNumQuestions(8);
        }
    };

    const handleCustomChange = (val) => {
        if (val === "") {
            setNumQuestions("");
            return;
        }
        const parsed = parseInt(val, 10);
        if (!isNaN(parsed)) {
            setNumQuestions(Math.min(20, Math.max(1, parsed)));
        }
    };

    const stepCustomCount = (delta) => {
        const current = typeof numQuestions === "number" ? numQuestions : 5;
        const next = Math.min(20, Math.max(1, current + delta));
        setNumQuestions(next);
    };

    const handleGenerateQuiz = async (e) => {
        if (e) e.preventDefault();
        if (!topic.trim()) {
            setError("Please enter a topic to generate a quiz.");
            return;
        }

        const finalCount = typeof numQuestions === "number" && numQuestions >= 1 ? numQuestions : 5;
        setNumQuestions(finalCount);

        setLoading(true);
        setError("");
        try {
            const res = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/quiz/generate`, {
                topic,
                numQuestions: finalCount,
            });

            setQuiz(res.data.quiz);
            setCurrentQuestionIndex(0);
            setSelectedOptions({});
            setScore(null);
            setShowReview(false);
        } catch (err) {
            console.error(err);
            setError("Failed to generate quiz. Please check your connection and try again.");
        }
        setLoading(false);
    };

    const handleOptionSelect = (letter) => {
        setSelectedOptions((prev) => ({
            ...prev,
            [currentQuestionIndex]: letter,
        }));
    };

    const handleNext = () => {
        if (currentQuestionIndex < quiz.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex((prev) => prev - 1);
        }
    };

    const handleSubmit = () => {
        let correct = 0;
        quiz.forEach((q, i) => {
            if (selectedOptions[i] === q.correctAnswer) {
                correct++;
            }
        });
        setScore(correct);
        setTimerActive(false);
    };

    const handleReset = () => {
        setQuiz([]);
        setScore(null);
        setSelectedOptions({});
        setCurrentQuestionIndex(0);
        setTimerActive(false);
        setShowReview(false);
        setError("");
    };

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
    };

    const currentQuestion = quiz[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === quiz.length - 1;
    const selectedOption = selectedOptions[currentQuestionIndex];
    const progressPercentage = quiz.length > 0 ? ((currentQuestionIndex + 1) / quiz.length) * 100 : 0;

    return (
        <div className=" mt-10 min-h-[80vh] flex items-center justify-center px-4 py-12 bg-slate-50">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden transition-all">
      
                {quiz.length === 0 && (
                    <form onSubmit={handleGenerateQuiz} className="p-8 sm:p-10">
                        <div className="text-center mb-8">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 mb-3">
                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                AI-Powered Assessment
                            </span>
                            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                                Create Your Custom Quiz
                            </h2>
                            <p className="text-slate-500 mt-2 text-sm sm:text-base">
                                Enter any subject or concept and test your knowledge in seconds.
                            </p>
                        </div>

                        {error && (
                            <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
                                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="space-y-6">
                          
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Quiz Topic
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g., React Hooks, World War II, Organic Chemistry..."
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                />
                            </div>

                           
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-semibold text-slate-700">
                                        Number of Questions
                                    </label>
                                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                                        {numQuestions || 5} {numQuestions === 1 ? "Question" : "Questions"}
                                    </span>
                                </div>

                                
                                <div className="grid grid-cols-5 gap-1.5 p-1.5 bg-slate-100 rounded-xl border border-slate-200/60">
                                    {presetCounts.map((count) => {
                                        const isActive = !isCustomCount && numQuestions === count;
                                        return (
                                            <button
                                                type="button"
                                                key={count}
                                                onClick={() => handlePresetClick(count)}
                                                className={`py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                                                    isActive
                                                        ? "bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200/80 scale-[1.02]"
                                                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                                                }`}
                                            >
                                                {count}
                                            </button>
                                        );
                                    })}

                                    <button
                                        type="button"
                                        onClick={handleCustomToggle}
                                        className={`py-2.5 px-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                                            isCustomCount
                                                ? "bg-indigo-600 text-white shadow-sm scale-[1.02]"
                                                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                                        }`}
                                    >
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                                        </svg>
                                        <span>Custom</span>
                                    </button>
                                </div>

                                {isCustomCount && (
                                    <div className="mt-3 p-3.5 bg-indigo-50/50 border border-indigo-100 rounded-xl flex items-center justify-between gap-4 animate-fadeIn">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-800">Custom Length</p>
                                            <p className="text-xs text-slate-500">Choose between 1 and 20 questions</p>
                                        </div>

                                        <div className="flex items-center bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                                            <button
                                                type="button"
                                                onClick={() => stepCustomCount(-1)}
                                                disabled={numQuestions <= 1}
                                                aria-label="Decrease questions"
                                                className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 active:bg-slate-200 disabled:opacity-30 font-bold text-lg transition cursor-pointer"
                                            >
                                                −
                                            </button>
                                            <input
                                                ref={customInputRef}
                                                type="number"
                                                value={numQuestions}
                                                onChange={(e) => handleCustomChange(e.target.value)}
                                                onBlur={() => {
                                                    if (!numQuestions || numQuestions < 1) setNumQuestions(5);
                                                }}
                                                min="1"
                                                max="20"
                                                aria-label="Custom question count"
                                                className="w-14 h-10 text-center font-bold text-slate-900 text-base border-x border-slate-100 focus:outline-none focus:bg-indigo-50/30 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => stepCustomCount(1)}
                                                disabled={numQuestions >= 20}
                                                aria-label="Increase questions"
                                                className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 active:bg-slate-200 disabled:opacity-30 font-bold text-lg transition cursor-pointer"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold shadow-md shadow-indigo-200 transition flex items-center justify-center gap-2 cursor-pointer"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Generating Questions...
                                    </>
                                ) : (
                                    "Start Quiz"
                                )}
                            </button>
                        </div>
                    </form>
                )}

               
                {quiz.length > 0 && score === null && (
                    <div>
                        <div className="w-full bg-slate-100 h-1.5">
                            <div
                                className="bg-indigo-600 h-1.5 transition-all duration-300 ease-out"
                                style={{ width: `${progressPercentage}%` }}
                            />
                        </div>

                        <div className="p-6 sm:p-10">
                            <div className="flex flex-wrap justify-between items-center gap-3 pb-6 mb-6 border-b border-slate-100">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                                        {topic}
                                    </span>
                                    <h3 className="text-lg font-bold text-slate-800">
                                        Question {currentQuestionIndex + 1}{" "}
                                        <span className="text-slate-400 font-normal">of {quiz.length}</span>
                                    </h3>
                                </div>

                                <div
                                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-bold border ${
                                        timer <= 60
                                            ? "bg-red-50 text-red-600 border-red-200 animate-pulse"
                                            : "bg-slate-50 text-slate-700 border-slate-200"
                                    }`}
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {formatTime(timer)}
                                </div>
                            </div>

                            <p className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed mb-6">
                                {currentQuestion.question}
                            </p>

                            <div className="space-y-3">
                                {currentQuestion.options.map((opt, i) => {
                                    const letter = optionLetters[i];
                                    const isSelected = selectedOption === letter;

                                    return (
                                        <button
                                            type="button"
                                            key={letter}
                                            onClick={() => handleOptionSelect(letter)}
                                            className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4 cursor-pointer ${
                                                isSelected
                                                    ? "border-indigo-600 bg-indigo-50/60 shadow-sm"
                                                    : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
                                            }`}
                                        >
                                            <span
                                                className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 transition ${
                                                    isSelected
                                                        ? "bg-indigo-600 text-white"
                                                        : "bg-slate-100 text-slate-600"
                                                }`}
                                            >
                                                {letter}
                                            </span>
                                            <span className={`text-base ${isSelected ? "font-semibold text-slate-900" : "text-slate-700"}`}>
                                                {opt}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                                <button
                                    type="button"
                                    onClick={handlePrevious}
                                    disabled={currentQuestionIndex === 0}
                                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent transition cursor-pointer"
                                >
                                    ← Previous
                                </button>

                                {isLastQuestion ? (
                                    <button
                                        type="button"
                                        onClick={handleSubmit}
                                        disabled={!selectedOption}
                                        className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed shadow-sm transition cursor-pointer"
                                    >
                                        Submit Quiz
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        disabled={!selectedOption}
                                        className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed shadow-sm transition cursor-pointer"
                                    >
                                        Next Question →
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}

               
                {score !== null && (
                    <div className="p-8 sm:p-10">
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-50 text-indigo-600 mb-4">
                                <span className="text-2xl font-extrabold">
                                    {Math.round((score / quiz.length) * 100)}%
                                </span>
                            </div>

                            <h3 className="text-2xl font-extrabold text-slate-900">
                                {score === quiz.length
                                    ? "Perfect Score!"
                                    : score >= quiz.length / 2
                                    ? "Great Job!"
                                    : "Keep Practicing!"}
                            </h3>
                            <p className="text-slate-600 mt-1">
                                You answered <strong className="text-slate-900">{score}</strong> out of{" "}
                                <strong className="text-slate-900">{quiz.length}</strong> questions correctly.
                            </p>

                            <div className="mt-6 flex flex-wrap justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowReview(!showReview)}
                                    className="px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                                >
                                    {showReview ? "Hide Answers" : "Review Answers"}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition cursor-pointer"
                                >
                                    Create Another Quiz
                                </button>
                            </div>
                        </div>

                        {showReview && (
                            <div className="mt-8 pt-6 border-t border-slate-100 space-y-4 max-h-96 overflow-y-auto pr-1">
                                {quiz.map((q, idx) => {
                                    const userAns = selectedOptions[idx];
                                    const isCorrect = userAns === q.correctAnswer;

                                    return (
                                        <div
                                            key={idx}
                                            className={`p-4 rounded-xl border ${
                                                isCorrect
                                                    ? "bg-emerald-50/50 border-emerald-200"
                                                    : "bg-red-50/50 border-red-200"
                                            }`}
                                        >
                                            <p className="font-semibold text-slate-800 text-sm mb-2">
                                                {idx + 1}. {q.question}
                                            </p>
                                            <div className="text-xs space-y-1">
                                                <p className={isCorrect ? "text-emerald-700 font-medium" : "text-red-700 font-medium"}>
                                                    Your answer: {userAns ? `${userAns}. ${q.options[optionLetters.indexOf(userAns)]}` : "No answer"}
                                                </p>
                                                {!isCorrect && (
                                                    <p className="text-emerald-700 font-medium">
                                                        Correct answer: {q.correctAnswer}. {q.options[optionLetters.indexOf(q.correctAnswer)]}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}