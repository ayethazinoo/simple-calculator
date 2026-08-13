/* eslint-disable no-eval */
// import "./App.css";
import Button from "./components/Button";
import Input from "./components/Input";
import Output from "./components/Output";
import { useState } from "react";

function App() {
  const [output, setOutputValue] = useState(0);
  const [input, setInputValue] = useState(0);

  function clickEventHandling(value) {
    console.log(value);
    
    //eslint-disable-next-line
    if (value == "AC") {
      setInputValue(0);
      setOutputValue(0);
    } //eslint-disable-next-line
    else if (value == "←") {
      if(input !== 0){
        input.length === 1 ? setInputValue(0) : setInputValue(input.slice(0,input.length-1))
      }
      
    } //eslint-disable-next-line
    else if (value == "=") {
      setOutputValue(eval(input));
      // console.log(eval(input));
      
      setInputValue(0);
    } else {
      //eslint-disable-next-line
      input === 0 || input ==="00" ? setInputValue(value) : setInputValue(input + value);
    }
  }

  return (
    <div className="container">
      <div className="calculator_frame">
        <Output output={output} />
        <Input input={input} />
        <Button clickEventHandling={clickEventHandling} />
      </div>
    </div>
  );
}

export default App;
