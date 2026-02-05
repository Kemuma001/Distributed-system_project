const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const routes = require("./routes");

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/", routes);

// MongoDB Atlas connection
mongoose.connect("mongodb+srv://eddahkemuma:qtuMA26UbOmHRK4X@cluster0.61dwm.mongodb.net/", )
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err));

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
