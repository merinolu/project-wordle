import React from "react";
import GuessInput from "../GuessInput/GuessInput";
import GuessResults from "../GuessResults/GuessResults";
import { sample, range } from "../../utils";
import { WORDS } from "../../data";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = React.useState(
    range(NUM_OF_GUESSES_ALLOWED).map(() => {
      return { value: "     ", id: Math.random() };
    }),
  );
  const [numGuess, setNumGuess] = React.useState(0);
  const [status, setStatus] = React.useState("in progress");

  const handleGuess = (value) => {
    if (numGuess >= NUM_OF_GUESSES_ALLOWED) {
      return;
    }
    const newGuesses = [...guesses];
    newGuesses[numGuess] = { ...newGuesses[numGuess], value };
    setGuesses(newGuesses);
    setNumGuess(numGuess + 1);
    if (value === answer) {
      setStatus("won");
    }
    if (numGuess + 1 >= NUM_OF_GUESSES_ALLOWED) {
      setStatus("lost");
    }
  };
  return (
    <>
      {status === "lost" && (
        <div className="sad banner">
          <p>
            Sorry, the correct answer is <strong>{answer.toUpperCase()}</strong>
            .
          </p>
        </div>
      )}
      {status === "won" && (
        <div className="happy banner">
          <p>
            <strong>Congratulations!</strong> Got it in
            <strong>{` ${numGuess} ${
              numGuess === 1 ? "guess" : "guesses"
            }`}</strong>
            .
          </p>
        </div>
      )}
      <GuessResults answer={answer} guesses={guesses} />
      <GuessInput
        disabled={status != "in progress"}
        handleGuess={handleGuess}
      />
    </>
  );
}

export default Game;
