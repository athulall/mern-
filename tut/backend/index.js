import express from 'express'
import logs from "./middleware/logs.js";

const app = express();

app.get('/', usercreaditials, (req, res) => {
    res.send('<h1>hello from admin</h1>');
});

app.listen(8000, () => console.log("server up"));
