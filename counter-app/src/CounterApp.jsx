import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrease, increase, reset } from "./redux/actions";

const CounterApp = () => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.count);
  // const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter App {count}</h1>
      <br />
      <br />
      <br />

      <button onClick={() => dispatch(increase())}>INCREMENT</button>
      <br />

      <button onClick={() => dispatch(decrease())}>DECREMENT</button>
      <br />
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
};
export default CounterApp;
