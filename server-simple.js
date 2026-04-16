const express = require('express');
const app = express();

const whitelist = {
    "testkey123": "user",
    "adminkey": "admin"
};

app.get('/auth/:key/:username', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    try {
        const key = Buffer.from(req.params.key, 'base64').toString('utf8');
        const username = Buffer.from(req.params.username, 'base64').toString('utf8');

        console.log(`[AUTH] Key: "${key}", User: "${username}"`);

        if (!whitelist[key]) {
            console.log('[AUTH] Invalid key');
            return res.status(400).json({ success: false, message: "Invalid key" });
        }

        console.log('[AUTH] Success!');
        
        res.status(200).json({
            success: true,
            name: whitelist[key],
            message: "Authenticated"
        });
    } catch (e) {
        console.log('[AUTH] Error:', e.message);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

app.listen(3000, () => console.log('✓ Simple auth server running on http://localhost:3000'));
