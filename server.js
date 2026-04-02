import express from 'express';
import { sum } from './sum.js';
const app = express();

app.get('/', (req, res) => {
    res.send('Hello, World!');
}

);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

app.get('/home', (req, res) => {
    res.json({
        msg: "Welcome to the Home Page!"
    })
})

app.get('/getSum/:a/:b', (req, res) => {
    const {a, b} = req.params;

    res.json({
        ans: sum(parseInt(a), parseInt(b))
    })
})