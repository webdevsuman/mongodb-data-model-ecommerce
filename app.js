import express from "express";
import cors from "cors";
import dbConnect from "./app/config/dbConnect.js";
import routes from "./app/routes/index.js";
import homeController from "./app/controllers/homeController.js";

// Connect to MongoDB
dbConnect();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Mount routes
app.use("/api", routes);

// Root route
app.get("/", homeController.getHome);

app.listen(port, () => console.log(`Server is running on port: ${port}`));
