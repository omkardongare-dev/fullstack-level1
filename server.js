const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


const userRoutes = require("./routes/userRoutes");
app.use("/api", userRoutes);


mongoose.connect("mongodb://127.0.0.1:27017/level1db")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));


app.get("/", (req, res) => {
  res.send("Server is running");
});


const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
