const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors()); // allow frontend
app.use(express.json());

// API route
app.get("/api/message", (req, res) => {
    res.json({ message: "Hello from Backend 🚀" });
});



app.listen(5000, () => {
   console.log(`Server running on port http://localhost:${5000}`);
});