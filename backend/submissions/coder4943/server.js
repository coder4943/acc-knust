const express = require("express");
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "Your Name",
    index: "YOUR_INDEX / Year 3",
    status: "ACC Backend Ready",
  });
});

app.listen(3000, () => console.log("Running on 3000"));
