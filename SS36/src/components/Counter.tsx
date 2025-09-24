import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increase, decrease, reset } from "../redux/counterSlice";
import { RootState, AppDispatch } from "../redux/store";

export default function Counter() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Count: {count}</h2>
      <button onClick={() => dispatch(increase())}>Increase</button>
      <button
        onClick={() => dispatch(decrease())}
        style={{ margin: "0 10px" }}
      >
        Decrease
      </button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}
