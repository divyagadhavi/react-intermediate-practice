// src/pages/Counter.js
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../redux/counterSlice";
 
function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
 
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Redux Counter</h1>
      <br/> <br/> <br/>
      <h2>{count}</h2>
      <br/>
      <button onClick={() => dispatch(increment())}>+</button>
      &nbsp; &nbsp; &nbsp;
      <button onClick={() => dispatch(decrement())}>-</button>
      &nbsp; &nbsp; &nbsp;
      <button onClick={() => dispatch(reset())}>X</button>
    </div>
  );
}
 
export default Counter;
 