"use client";
import React, { useState } from "react";

export default function Home() {
  const [counter, setCounter] = useState(0);
  const increment = () => {
    setCounter(counter + 1);
  };
  const decrement = () => {
    setCounter(counter - 1);
  };

  return (
    <div className="font-sans min-h-screen p-8 pb-20 gap-16 sm:p-20">
      {counter}
      <button
        onClick={increment}
        className="px-8 py-2 bg-blue-300 rounded-lg mx-8"
      >
        +
      </button>
      <button
        onClick={decrement}
        className="px-8 py-2 bg-green-300 rounded-lg mx-8"
      >
        -
      </button>
    </div>
  );
}
