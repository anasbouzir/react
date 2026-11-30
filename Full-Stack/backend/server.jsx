const express = require("express");
const cors = require("cors");
const authRoute = require("./routes/authRoute");
const championRoute = require("./routes/championRoute");
const messageRoute = require("./routes/messageRoute");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", authRoute);
app.use("/api", championRoute);
app.use("/api", messageRoute);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Serveur backend démarré sur http://localhost:${PORT}`);
});
