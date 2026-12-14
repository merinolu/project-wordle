import React from "react";

function GuessInput({ handleGuess, disabled }) {
  const [guess, setGuess] = React.useState("");
  const validGuess = "[A-Za-z]{5}";
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        handleGuess(guess.toUpperCase());
        setGuess("");
      }}
      className="guess-input-wrapper"
    >
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        value={guess}
        onChange={(event) => {
          const newGuess = event.target.value;
          setGuess(newGuess);
          newGuess.match(validGuess) && event.target.setCustomValidity("");
        }}
        id="guess-input"
        onInvalid={(event) => {
          event.target.setCustomValidity("Please enter a 5 letter word.");
        }}
        disabled={disabled}
        // onInput={(e) => e.target.setCustomValidity("")}
        type="text"
        pattern={validGuess}
      />
    </form>
  );
}

export default GuessInput;
