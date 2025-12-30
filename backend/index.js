const express = require("express");
const { nanoid } = require("nanoid");
const path = require("path");

const app = express();
app.use(express.json());

const urlDB = {};

app.use(express.static(path.join(__dirname, "../public")));

app.post("/api/shorten", (req, res) => {
  const { longUrl } = req.body;
  const id = nanoid(6);
  urlDB[id] = longUrl;
  res.json({ shortUrl: `http://localhost:5000/${id}` });

});

app.get("/:id", (req, res) => {
  const long = urlDB[req.params.id];
  if (!long) return res.status(404).send("URL not found");
  res.redirect(long);
});

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));

