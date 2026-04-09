

 const express = require("express");
const app = express();

app.get("/test", (req, res) => {
  res.send("Hello from the server!!!!!!!");
});

app.listen(7777, () => {
  console.log("Server running on port 7777");
});