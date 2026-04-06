import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import CounterApp from "./CounterApp";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Provider store={store}>
        <CounterApp />
      </Provider>
    </>
  );
}

export default App;
