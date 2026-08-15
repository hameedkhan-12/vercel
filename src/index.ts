import express from "express";
import cors from "cors";
import publishRoutes from './routes/publish'

const app = express();
app.use(cors());
app.use(express.json())

app.listen(3000, () => {
  console.log("app is running on port 3000");
});

app.use('/publish', publishRoutes)