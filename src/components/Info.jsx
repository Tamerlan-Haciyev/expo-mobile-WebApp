import { useRef, useState } from "react";

const Info = () => {
  const [num, setNum] = useState(0);
  const numElement = useRef(null);
  return (
    <div className="border border-gray-300 rounded-2xl p-3 shadow-xl my-6 h-32">
      <h1>Basliq</h1>
      <p ref={numElement}>{num}</p>
      <button
        className="button"
        onClick={() => (numElement.current.style.backgroundColor = "red")}
      >
        click
      </button>
      <button
        className="button ml-2"
        onClick={() => document.title="Salam dunya!"}
      >
        click
      </button>
    </div>
  );
};

export default Info;
