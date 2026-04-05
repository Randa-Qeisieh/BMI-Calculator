import {useState} from "react";

const App = () => {

  //creating state variables
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) {
      setResult("Please enter both height and weight!");
      return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters).toFixed(1);

    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi >= 18.5 && bmi < 25) category = "Normal weight";
    else if (bmi >= 25 && bmi < 30) category = "Overweight";
    else category = "Obese";

    setResult(`Your BMI is ${bmi} : You are ${category}`);
  }

  return <div>

    <div className="container">

      {/* Heading */}
      <h1>BMI Calculator</h1>

      {/* Height */}
      <label htmlFor="height">Height (cm)</label>
      <input 
        type="number" i
        d="height" 
        placeholder="e.g. 170" 
        value={height}
        /*setting up an event handler for the input field in react
          onchange listens for changes in the input field when the user types something
          (e) event object, {} an arrow function that runs every time the input changes
          */
        onChange={(e) => setHeight(e.target.value)}
      />

      {/* Weight */}
      <label htmlFor="weight">Weight (kg)</label>
      <input 
        type="number" 
        id="weight" 
        placeholder="e.g. 65" 
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      {/* Calculate Button */}
      <button onClick={calculateBMI}>Calculate</button>

      {/* Result */}
      <div className="result">{result}</div>

    </div>    
    
    </div>;
};

export default App;