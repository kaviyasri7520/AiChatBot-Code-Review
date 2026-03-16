import { useState } from "react";

function App() {

  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  const reviewCode = async () => {

    setLoading(true);
    setReview("");

    try {

      const res = await fetch("http://localhost:3001/ai/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ code })
      });

      const data = await res.json();
      setReview(data.review);

    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      setReview("Error contacting AI service");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>

      <h1>AI Code Review Assistant</h1>

      <textarea
        rows="12"
        style={{ width: "100%", fontSize: "14px" }}
        placeholder="Paste your code here..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <br /><br />

      <button onClick={reviewCode}>
        Review Code
      </button>

      {loading && <p>Analyzing code...</p>}

      <h3>AI Response</h3>

      <pre
        style={{
          background: "#f4f4f4",
          padding: "20px",
          whiteSpace: "pre-wrap"
        }}
      >
        {review}
      </pre>

    </div>
  );
}

export default App;