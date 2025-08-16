const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;

// هذا السطر يخبر السيرفر أن يعرض أي ملفات ثابتة من داخل مجلد 'public'
app.use(express.static('public'));

// هذا السطر ينشئ "واجهة" (API) لجلب المنتجات من قاعدة البيانات
app.get('/api/products', (req, res) => {
    fs.readFile(path.join(__dirname, 'database.json'), 'utf8', (err, data) => {
        if (err) {
            console.error("Could not read database file:", err);
            res.status(500).send('Error reading database file');
            return;
        }
        res.json(JSON.parse(data));
    });
});

app.listen(port, () => {
    console.log(`Server is running successfully at http://localhost:${port}`);
});