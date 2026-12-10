const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send(`
        <html>
        <head>
            <title>My Devops CI/CD Project</title>
            <style>
                body {
                    background: #0f172a;
                    color: white;
                    font-family: Arial, sans-serif;
                    text-align: center;
                    padding-top: 100px;
                }
                h1 { color: #38bdf8; }
                .status { color: #4ade80; }
            </style>
        </head>
        <body>
            <h1>My DevOps CI/CD Pipeline</h1>
            <h2>Welcome to my Node.js Application</h2>
            <p>Developed by Bhanuprasad P</p>
            <p>Application Version: 2.0.0</p>
            <h3 class="status">
                Application Running Successfully
            </h3>
            <p>GitHub Actions | Docker | Kubernetes</p>
        </body>
        </html>
    `);
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "healthy" });
});

if (require.main === module) {
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;

