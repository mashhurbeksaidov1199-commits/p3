const express = require('express');

const app = express();

function gcd(a, b) {
    while (b) {
        [a, b] = [b, a % b];
    }
    return a;
}

app.get('/mashhurbeksaidov1199_gmail_com', (req, res) => {
    const x = Number(req.query.x);
    const y = Number(req.query.y);

    if (!Number.isFinite(x) || !Number.isFinite(y) || x <= 0 || y <= 0) {
        return res.type('text/plain').send('NaN');
    }

    const lcm = Math.trunc((x * y) / gcd(x, y));

    res.type('text/plain').send(String(lcm));
});

// ВАЖНО: Render сам задаёт PORT
const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
    console.log('Server is running');
});