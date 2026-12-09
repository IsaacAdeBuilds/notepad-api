import express from "express"
const app = express();

app.use(express.json());

app.get("/", (request, response) => {
response.status(200).send("Hi there, welcome to my Notepad API!!");
});
app.listen( 3000, () => {
    console.log("The server is live!!!");
});