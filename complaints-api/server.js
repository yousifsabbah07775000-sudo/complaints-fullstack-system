const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/auth.routes");
const complaintsRoutes = require("./routes/complaints.routes");
const errorHandler = require("./middleware/error.middleware");
app.use(authRoutes);
app.use(complaintsRoutes);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
