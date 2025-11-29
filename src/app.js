const express = require("express");
const petsRouter = require("./routes/pets.routes");
const logger = require("./middleware/logger");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(logger);

app.use("/pets", petsRouter);

app.listen(PORT, () => {
  console.log(`🚀 Pet API server running on port ${PORT}`);
});
