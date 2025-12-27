const express = require('express');
const app = express();

app.get('/employees', function (req, res) {
    fs.readFile('data.json', 'utf8', function (err, data) {
        if (err) {
            res.send('Xəta var');
            return;
        }

        res.send(JSON.parse(data));
    });
});

app.listen(3000, function () {
    console.log('Server işləyir');
});
