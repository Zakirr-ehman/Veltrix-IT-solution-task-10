import React, { useEffect, useState } from "react";
import API from "./api/api.js";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    API.get("/message")
      .then(res => setMessage(res.data.message))
      .catch(err => console.log(err));
  }, []);

  

  return (
    <div>
      <h1>{message}</h1>
      
    </div>
  );
}

export default App;