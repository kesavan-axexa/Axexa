const express = require('express');
const app = express();
const http = require('http');
const nodemailer = require('nodemailer');
const path = require('path');
const bodyParser = require('body-parser');
const dotenv = require('dotenv').config()
const server = http.createServer(app);
const port = process.env.port;

app.set("port", port);


console.log(process.env.user,process.env.pass, process.env.mailTo)
// Middleware for parsing JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the current directory
app.use(express.static(__dirname));

// Define a route for the root URL
// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, "contact.html"));
// });

app.post('/sendmail', (req, res) => {
    var name = req.body.name;
    var email = req.body.email;
    var subject = req.body.subject;
    var message = req.body.message;

    var transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.user,
            pass: process.env.pass
        }
    });
    var mailOption = {

        to: process.env.mailTo,
        subject: subject,
        html: `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Contact Form Submission</title>
            <style>
                body {
                    font-family: 'Arial', sans-serif;
                    background-color: #f4f4f4;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                }
        
                .email-container {
                    background-color: #ffffff;
                    padding: 20px;
                    border-radius: 8px;
                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                    max-width: 400px;
                    width: 100%;
                    text-align: center;
                }
        
                h2 {
                    color: #d81f25;
                    margin-bottom: 10px;
                }
        
                p {
                    color: #333;
                    margin: 10px 0;
                }
        
                .email-container {
                    transition: transform 0.3s ease-in-out;
                }
        
                .email-container:hover {
                    transform: scale(1.05);
                }
        
                .email-container h2 {
                    font-size: 1.5em;
                }
        
                .email-container p {
                    font-size: 1.2em;
                }
                
                span{
                    font-weight :700;
                    font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
                  }
            </style>
        </head>
        <body>
            <div class="email-container">
                <p><span>Name: </span>${name}</p>
                <p><span>Email: </span>${email}</p>
                <p><span>Message: </span>${message}</p>
            </div>
        </body>
        </html>
        `
    };

    transporter.sendMail(mailOption, (err, info) => {
        if (err) {
            console.error(err);
            res.status(500).send("Internal Server Error");
        } else {
            console.log(info.response);
            res.status(200).send({success:true});
            alert('Mail sent')
        }
    });
});
server.listen(port, () => {
    console.log("Server running on port " + port);
});




// contact.axexa@gmail.com
// aXex@221