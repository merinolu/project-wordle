import React from "react";
import { checkGuess } from "../../game-helpers";

function Guess({ value, answer }) {
  return (
    <>
      {value === "     "
        ? value
            .split("")
            .map((_, index) => <span key={index} className="cell"></span>)
        : checkGuess(value, answer).map(({ letter, status }, index) => (
            <span key={index} className={"cell " + status}>
              {letter}
            </span>
          ))}
    </>
  );
}

export default Guess;
