import { useEffect, useState } from "react"


export default function Effect() {
  const [text, setText] = useState("Ilkin yazi")
  const [num, setNum] = useState(0);
  
  useEffect(() => {
    const controller = new AbortController();
    const res = fetch('https://jsonplaceholder.typicode.com/posts/1', {
      signal: controller.signal,
    })
    .then(response => response.json())
    .then(json => {
      setText(json?.body)
      console.log(json)
    })
    .catch((err) => {
      if (error.name !== 'AbortError') console.log(err);
    })
    return () => controller.abort();
  }, []);

  return (
    <div className="main-container h-52 md:h-32">
      <h2>Effect Component</h2>
      <p>{text}</p>
      <p>{num}</p>
      <button onClick={() => setNum(num+1)} className="button">click</button>
    </div>
  )
}
