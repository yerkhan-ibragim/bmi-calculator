# BMI Calculator

Yerkhan Ibragim  
SE-2510  
Assignment 1 — Server-Side Programming

## About the project

This is a BMI calculator made with Node.js and Express.
The user enters weight in kg and height in cm.
The server calculates BMI and shows the result with a category.

## 1. Setup

First, I installed Node.js and checked the Node.js and npm versions.
Then I created the project using `npm init -y` and installed Express
using `npm install express`.

![Setup](screenshots/01-setup.png)

## 2. Server

The main file is `server.js`. The server runs on port 3000.

There are two routes:
- GET `/` opens the form.
- POST `/calculate-bmi` receives the weight and height and returns the result.

I used `express.urlencoded` to read the values from the form.

![Server](screenshots/02-server.png)

## 3. Form

I created the form in `public/index.html`.
It has two inputs and a Calculate BMI button.
Both inputs are required and must contain positive numbers.

![Form](screenshots/03-form.png)

## 4. Calculation

Height is entered in centimetres, so the server divides it by 100.
Then it calculates BMI using this formula:

BMI = weight / (height in metres * height in metres)

For 62 kg and 180 cm, the result is 19.14 — Normal weight.

The categories have different colours:
- Underweight: blue, below 18.5.
- Normal weight: green, from 18.5 to below 25.
- Overweight: yellow, from 25 to below 30.
- Obese: red, 30 or more.

I used these continuous ranges because some values fall between
the ranges written in the assignment.

![Normal result](screenshots/04-normal.png)

![Overweight result](screenshots/05-overweight.png)

## 5. Checking invalid input

The server checks the values too, because browser validation
can be bypassed.

Empty values, text, infinity, zero and negative numbers are rejected.
I tested a negative weight using curl. The server returned
400 Bad Request and the message "Invalid input".

![Validation](screenshots/06-validation.png)

## 6. CSS

The styles are in `public/style.css`.
I added a card, input styles, buttons and colours for the results.
I also added a media query for smaller screens.

![Small screen](screenshots/07-mobile.png)

## Running the project

Install the dependencies:

    npm install

Start the server:

    node server.js

Then open http://localhost:3000.

If PowerShell blocks npm, use `npm.cmd install`.

## Summary

I checked all four categories and tested a negative weight.
The results matched the expected values.

I learned how an HTML form sends values to an Express server
and how the server sends back a page with the result.