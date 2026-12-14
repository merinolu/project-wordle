import React from "react";
import Guess from "../Guess/Guess";

function GuessResults({ guesses, answer }) {
  return (
    <div className="guess-results">
      {guesses.map(({ value, id }) => (
        <p key={id} className="guess">
          <Guess answer={answer} value={value} />
        </p>
      ))}
    </div>
  );
}

export default GuessResults;
