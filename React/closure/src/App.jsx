import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setTimeout(() => {
      console.log(count);
      setCount(count + 1);
    }, [2000]);
  }

  return (
    <>
      <button onClick={handleClick}>Count: {count}</button>
    </>
  );
}

export default App;
