import express from "express"
import notesRouter from "./routes/notesRoutes.mjs";
const app = express();

app.use(express.json());
app.use("/api/v1", notesRouter);

app.listen( 3000, () => {
    console.log("The server is live!!!");
});