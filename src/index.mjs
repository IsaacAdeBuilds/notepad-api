import express from "express"
import notesRouter from "./routes/notesRoutes.mjs";
const app = express();

app.use(express.json());
app.use("/api/v1", notesRouter);
app.use((request, response) => {
    return response.status(404).json({msg: "Route does not exist!"})
});
app.use((err, request, response, next) => {
    console.error("Error: ", err);
    return response.status(err.status ?? 500).json({msg: err.type === "entity.parse.failed" ? "Invalid JSON" : "Something went wrong!"})
    });

app.listen( 3000, () => {
    console.log("The server is live!!!");
});