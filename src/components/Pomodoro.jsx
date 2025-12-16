import React, { useState, useEffect } from 'react'

export default function Pomodoro() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            if (isBreak) {
              setMinutes(25);
              setIsBreak(false);
            } else {
              setMinutes(5);
              setIsBreak(true);
            }
            setSeconds(0);
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, minutes, seconds, isBreak]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsBreak(false);
    setMinutes(25);
    setSeconds(0);
  };

  const switchMode = () => {
    setIsRunning(false);
    if (isBreak) {
      setMinutes(25);
      setIsBreak(false);
    } else {
      setMinutes(5);
      setIsBreak(true);
    }
    setSeconds(0);
  };

  const padZero = (number) => {
    return (number < 10 ? "0" : "") + number;
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <div className={`
        rounded-3xl shadow-2xl p-12 w-full max-w-md
        transform transition-all duration-500
        ${isBreak
          ? 'bg-gradient-to-br from-green-500 to-teal-600'
          : 'bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-gray-700'}
      `}>
        <h2 className="text-3xl font-bold text-white text-center mb-8 tracking-wide">
          {isBreak ? '☕ Break Time' : '💪 Work Time'}
        </h2>

        <div className="bg-black bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-gray-600">
          <div className="text-7xl font-bold text-white text-center font-mono tracking-wider">
            {padZero(minutes)}:{padZero(seconds)}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={toggleTimer}
            className="bg-gray-700 text-white font-semibold py-4 px-6 rounded-xl
                     hover:bg-gray-600 transition-all duration-200
                     transform hover:scale-105 active:scale-95 shadow-lg border border-gray-600"
          >
            {isRunning ? '⏸️ Pause' : '▶️ Start'}
          </button>

          <div className="flex gap-3">
            <button
              onClick={resetTimer}
              className="flex-1 bg-gray-700 bg-opacity-50 text-white font-semibold py-3 px-4 rounded-xl
                       hover:bg-opacity-70 transition-all duration-200
                       transform hover:scale-105 active:scale-95 backdrop-blur-sm border border-gray-600"
            >
              🔄 Reset
            </button>

            <button
              onClick={switchMode}
              className="flex-1 bg-gray-700 bg-opacity-50 text-white font-semibold py-3 px-4 rounded-xl
                       hover:bg-opacity-70 transition-all duration-200
                       transform hover:scale-105 active:scale-95 backdrop-blur-sm border border-gray-600"
            >
              {isBreak ? '💼 Work' : '☕ Break'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
