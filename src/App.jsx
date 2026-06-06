import { useState } from 'react'
import './App.css'
import './styles.css'
import MyElement from './components/MyElement';

function App() {
  const [text, setText] = useState("");

  const fetchText = async () => {
    try {
      const res = await fetch("/api/message");
      const data = await res.json();
      setText(data.text);

      setTimeout(() => {
        setText("");
      }, 5000);
      
    } catch (error) {
      console.error("Fetch failed:", error);
    }
  };

  return (
    <>
      <section id="center">
      
          <MyElement>
            <h1>Containerization test app</h1>
            <p>This is a simple React application to test containerization with separate frontend and backend services</p>

            <button
                type="button"
                className="button"
                onClick={fetchText}
            >
              Fetch quote from backend
            </button>
            {text && <p className="quotes">{text}</p>}

          </MyElement>
       
      </section>

    </>
  )
}

export default App
