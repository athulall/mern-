import express from 'express';
import path from 'path';
import route from './routes/route.js';

const app = express();

// ✅ extract join from path
// const { join } = path;

app.set('view engine', 'ejs');

// ✅ correct static folder path
// app.use(express.static(join(process.cwd(), 'public')));

// ✅ use routes
app.use('/', route);

app.listen(5000, () => console.log("server up"));
