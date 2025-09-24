import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateRandom, resetList } from "../redux/numberSlice";
import { RootState, AppDispatch } from "../redux/store";

export default function NumberList() {
  const numbers = useSelector((state: RootState) => state.numbers.list);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h3>List number: [{numbers.join(", ")}]</h3>
      <button onClick={() => dispatch(generateRandom())}>
        Random number
      </button>
      <button
        onClick={() => dispatch(resetList())}
        style={{ marginLeft: "10px" }}
      >
        Reset list
      </button>
    </div>
  );
}
