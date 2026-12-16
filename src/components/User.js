import { useState } from "react";
const User = (props) => {
  const [count, setCount] = useState(0);

  return (
    <div className="user-card">
      <h2>Count: {count}</h2>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Counter
      </button>
      <h2>Name: {props.name}</h2>
      <h3>Location: Delhi</h3>
    </div>
  );
};

export default User;
