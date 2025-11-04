const express   = require('express');
const app = express();
app.use('/', (req, res) => {
    res.send('Hello Server!');
})
app.use('/hello', (req, res) => {
    res.send('Hello hello!');
})
app.use('/test', (req, res) => {
    res.send('Hello test!');
})
app.use('/dashboard', (req, res) => {
    res.send('Hello dashboard!');
})
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});