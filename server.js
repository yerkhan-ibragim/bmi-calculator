const express = require("express");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

function resultPage(title, message, color) {
    return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <main class="card">
                <p class="label">BMI CALCULATOR</p>
                <h1>${title}</h1>
                <p class="result ${color}">${message}</p>
                <a class="button" href="/">Back to calculator</a>
            </main>
        </body>
        </html>
    `;
}

app.post("/calculate-bmi", (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (!Number.isFinite(weight) || !Number.isFinite(height) ||
        weight <= 0 || height <= 0) {
        return res.status(400).send(
            resultPage("Invalid input", "Enter positive numbers for weight and height.", "red")
        );
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    if (!Number.isFinite(bmi) || bmi <= 0) {
        return res.status(400).send(
            resultPage("Invalid input", "These values cannot be used to calculate BMI.", "red")
        );
    }

    let category;
    let color;

    if (bmi < 18.5) {
        category = "Underweight";
        color = "blue";
    } else if (bmi < 25) {
        category = "Normal weight";
        color = "green";
    } else if (bmi < 30) {
        category = "Overweight";
        color = "yellow";
    } else {
        category = "Obese";
        color = "red";
    }

    res.send(resultPage(`Your BMI: ${bmi.toFixed(2)}`, category, color));
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});