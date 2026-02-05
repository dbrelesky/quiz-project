"use client";

import { useState } from "react";
import { questions, personalities, PersonalityType } from "./data/quiz-data";

type Screen = "start" | "quiz" | "results";

interface Scores {
  earlyBird: number;
  adventurer: number;
  intellectual: number;
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Scores>({
    earlyBird: 0,
    adventurer: 0,
    intellectual: 0,
  });

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQuestion(0);
    setScores({ earlyBird: 0, adventurer: 0, intellectual: 0 });
  };

  const handleAnswer = (personality: PersonalityType) => {
    const newScores = {
      ...scores,
      [personality]: scores[personality] + 1,
    };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("results");
    }
  };

  const handleRestart = () => {
    setScreen("start");
    setCurrentQuestion(0);
    setScores({ earlyBird: 0, adventurer: 0, intellectual: 0 });
  };

  const getResults = () => {
    const total = questions.length;
    const percentages = {
      earlyBird: Math.round((scores.earlyBird / total) * 100),
      adventurer: Math.round((scores.adventurer / total) * 100),
      intellectual: Math.round((scores.intellectual / total) * 100),
    };

    const primaryType = (Object.keys(scores) as PersonalityType[]).reduce(
      (a, b) => (scores[a] > scores[b] ? a : b)
    );

    return { percentages, primaryType };
  };

  if (screen === "start") {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-4">
        <div className="card text-center max-w-md w-full">
          <h1 className="text-3xl font-semibold text-[#1a1a1a] mb-3">
            Coffee Personality Quiz
          </h1>
          <p className="text-[#666] mb-8">
            Discover which coffee matches your unique personality in just 5 questions.
          </p>
          <button onClick={handleStart} className="btn-primary">
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (screen === "quiz") {
    const question = questions[currentQuestion];
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-4">
        <div className="card max-w-lg w-full">
          <div className="text-[#666] text-sm mb-6">
            Question {currentQuestion + 1} of {questions.length}
          </div>
          <h2 className="text-xl font-medium text-[#1a1a1a] mb-6">
            {question.question}
          </h2>
          <div className="space-y-3">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(answer.personality)}
                className="answer-btn"
              >
                {answer.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const { percentages, primaryType } = getResults();
  const primary = personalities[primaryType];

  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-4">
      <div className="card max-w-lg w-full">
        <div className="text-center mb-6">
          <div className="text-4xl mb-4">☕</div>
          <h2 className="text-2xl font-semibold text-[#1a1a1a] mb-2">
            You are {primary.name}!
          </h2>
          <p className="text-[#666]">{primary.description}</p>
        </div>

        <div className="bg-[#fafafa] rounded-lg p-4 mb-6">
          <h3 className="font-medium text-[#1a1a1a] mb-1">
            Your Coffee Match: {primary.coffeeMatch}
          </h3>
          <p className="text-[#666] text-sm">{primary.coffeeDescription}</p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium text-[#1a1a1a] mb-3">Your Breakdown</h3>
          <div className="space-y-3">
            {(Object.keys(percentages) as PersonalityType[]).map((type) => (
              <div key={type}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[#333]">{personalities[type].name}</span>
                  <span className="text-[#666]">{percentages[type]}%</span>
                </div>
                <div className="h-2 bg-[#e5e5e5] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#333] rounded-full transition-all duration-500"
                    style={{ width: `${percentages[type]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <button onClick={handleRestart} className="btn-primary w-full">
          Take Quiz Again
        </button>
      </div>
    </div>
  );
}
