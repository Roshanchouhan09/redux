import "./App.css";
import Navbar from "./components/Navbar";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, multiply } from "./redux/counter/counterSlice";

function App() {
  const dispatch = useDispatch();
  const counterValue = useSelector((state) => state.counter.value);

  return (
    <>
      <Navbar />
      <div>
        <button onClick={() => dispatch(decrement())}>-</button>
        Currently count is {counterValue}
        <button onClick={() => dispatch(increment())}>+</button>
        <button onClick={() => dispatch(multiply(2))}>*</button>
      </div>
    </>
  );
}

export default App;
