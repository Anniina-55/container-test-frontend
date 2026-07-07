import { useState } from 'react'
import './App.css'
import './styles.css'
import MyElement from './components/MyElement';
import { getQuote, createQuote } from "./API/quotes";

function App() {
  const [text, setText] = useState("");
  const [newQuote, setNewQuote] = useState("");
  const [error, setError] = useState("");

  const fetchText = async () => {
    try {
      setError("");
      const data = await getQuote();
      setText(data.text);

      setTimeout(() => {
        setText("");
      }, 5000);
      
    } catch (error) {
      console.error("Fetch failed:", error);
      setError("Sorry, can't fetch quotes right now")	
    }
  };

  const postQuote = async () => {
    try {
      setError("");
      const data = await createQuote(newQuote);
      console.log("Created:", data);
      setNewQuote("New quote successfully added!");

      setTimeout(() => {
        setNewQuote("");
      }, 5000);

    } catch (error) {
      console.error("POST failed:", error);
      setError("Error creating new quote")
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
	    {error && <p className="error">{error}</p>}
            {text && <p className="quotes">{text}</p>}
            

            <h3>Add new quote</h3>
            <div className="quote-form">
              <textarea
                value={newQuote}
		onChange={(e) => setNewQuote(e.target.value)}
		placeholder="Write a new quote..."
	      />

              <button
                type="button"
		className="button"
		onClick={postQuote}	      
              >
                Add quote
              </button>
             </div>

              {error && <p className="error">{error}</p>}

          </MyElement>
       
      </section>

    </>
  )
}

export default App
