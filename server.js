const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;
const appDir = path.join(__dirname, "app");

app.use(express.static(appDir));

app.get("/", (_req, res) => {
  res.sendFile(path.join(appDir, "index.html"));
});

app.listen(port, () => {
  console.log(`ManoMitra is running at http://localhost:${port}`);
});
