import React, { useState } from "react";

const Couter = () => {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(10);
  //   const count = 0;

  return (
    <>
      <p>counter::::{count}</p>
      <p>count2==={count2}</p>
      <div onClick={() => setCount(count + 1)}>count1b+</div>
      <div onClick={() => setCount(count - 1)}>count1b-</div>

      <div onClick={() => setCount2(count2 + 1)}>count2b+</div>
      <div onClick={() => setCount2(count2 - 1)}>count2b-</div>
    </>
  );
};

export default Couter;
