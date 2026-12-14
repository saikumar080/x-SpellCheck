
import { useState } from "react";
import "./App.css";

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example",
};

function App() {
  const [text, setText] = useState("");

  const checkSpelling = (value) => {
    setText(value);
  };

  // Find the first misspelled word
  const words = text.match(/\b[a-zA-Z]+\b/g) || [];

  const incorrectWord = words.find(
    (word) => customDictionary[word.toLowerCase()]
  );

  const correction = incorrectWord
    ? customDictionary[incorrectWord.toLowerCase()]
    : null;

  return (
    <div className="App">
      <textarea
        value={text}
        onChange={(e) => checkSpelling(e.target.value)}
        placeholder="Enter your text here..."
      />

      {correction && (
        <p>
          Did you mean: {correction}?
        </p>
      )}
    </div>
  );
}

export default App;
