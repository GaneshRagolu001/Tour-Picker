import fs from "node:fs/promises";

import bodyParser from "body-parser";
import express from "express";

const app = express();

app.use(express.static("images"));
app.use(bodyParser.json());

// CORS

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*"); // allow all domains
  res.setHeader("Access-Control-Allow-Methods", "GET, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  next();
});

app.get("/places", async (req, res) => {
  const fileContent = await fs.readFile("./data/places.json");

  const placesData = JSON.parse(fileContent);

  res.status(200).json({ places: placesData });
});

app.get("/user-places", async (req, res) => {
  const fileContent = await fs.readFile("./data/user-places.json");

  const places = JSON.parse(fileContent);

  res.status(200).json({ places });
});

app.put("/user-places", async (req, res) => {
  const newPlace = req.body.place;
  const prevPlacesFile = await fs.readFile("./data/user-places.json");
  const prevPlaces = JSON.parse(prevPlacesFile);

  const alreadyExists = prevPlaces.some((p) => p.id === newPlace.id);

  if (alreadyExists) {
    return res.status(400).json({ message: "Place already selected!" });
  }

  const places = [...prevPlaces, newPlace];
  await fs.writeFile("./data/user-places.json", JSON.stringify(places));

  res.status(200).json({ message: "User places updated!" });
});

app.put("/user-places/delete", async (req, res) => {
  const place = req.body.place;
  const prevPlacesFile = await fs.readFile("./data/user-places.json");
  const prevPlaces = JSON.parse(prevPlacesFile);

  const finalPlaces = prevPlaces.filter((p) => p.id !== place.id);

  await fs.writeFile("./data/user-places.json", JSON.stringify(finalPlaces));

  res.status(200).json({ message: "User places updated!" });
});

// 404
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return next();
  }
  res.status(404).json({ message: "404 - Not Found" });
});

app.listen(3000, () => {
  console.log("https:localhost/3000");
});
