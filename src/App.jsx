import { useState } from "react";
import Info from "./components/Info";
import Effect from "./components/Effect";
import { useData } from "./Contex/ContextData";
import Todos from "./components/Todos";
import Top from "./components/Top";
import AdMarquee from "./components/Ads/Ads";

function App() {
  const [count, setCount] = useState(0);
  const doubledCount = count * 2;
  let bgColor = "";
  if (count < 0) bgColor = "bg-red-200";
  else if (count > 0) bgColor = "bg-green-200";
  else bgColor = "";

  const data = useData();

  return (
    <div className="p-3">
      <AdMarquee />
      <Top />
      <div
        className={`border border-gray-300 rounded-2xl p-3 shadow-xl ${bgColor}`}
      >
        <h2>Basliq</h2>
        <p>Count: {count}</p>
        <p>Doubled count: {doubledCount}</p>
        <button
          className="button mr-2"
          onClick={() => setCount((prev) => prev + 1)}
        >
          artir
        </button>
        <button className="button" onClick={() => setCount((prev) => prev - 1)}>
          azalt
        </button>
      </div>
      <Info />
      <Effect />
      <div className="main-container h-full">
        <h2>Burada provide ile melumat alinacaq.</h2>
        <p>{data.text}</p>
        <p>{data.name}</p>
        <p>{data.surname}</p>
        <button onClick={data.changeText} className="button">click</button>
      </div>

      <Todos />
    </div>
  );
}
export default App;
