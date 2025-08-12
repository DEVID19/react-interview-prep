function Counter() {
  const [count, setCount] = React.useState(0);
  const increment = () => {
    setCount(count + 1);
  };
  //*  this is the real react without jsx and below  we use the babel to convert the html code to jsx
  //   return React.createElement(
  //     "div",
  //     null,
  //     React.createElement("p", null, `count : ${count}`),
  //     React.createElement("button", { onClick: increment }, `Increment`)
  //   );

  return (
    <div>
      <p>Count : {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(Counter));
