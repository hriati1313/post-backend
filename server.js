const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const memberRoute = require("./routes/memberRoute");
const postRoute = require("./routes/postRoute");

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use("/api/member", memberRoute);
app.use("/api/post", postRoute);

PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}, Database connected`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
