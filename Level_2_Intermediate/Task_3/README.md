\# Task 3 – Contact Form Using Node.js and Express.js



\## Project Overview

This project is a simple Contact Form application developed using Node.js, Express.js, and EJS. It allows users to submit their name, email address, and message through a web form.



After submitting the form, the server displays a thank-you message confirming successful submission.



\## Features

\- User-friendly contact form.

\- Name, email, and message input fields.

\- Express.js server-side form handling.

\- EJS template rendering.

\- Static CSS and JavaScript files.

\- Thank-you message after form submission.



\## Technologies Used

\- HTML5

\- CSS3

\- JavaScript

\- Node.js

\- Express.js

\- EJS



\## Project Structure

```text

Task\_3/

│

├── app.js

├── package.json

├── package-lock.json

│

├── public/

│   ├── css/

│   │   └── style.css

│   │

│   └── js/

│       └── main.js

│

└── views/

&#x20;   └── index.ejs

```



\## Application Routes



| Method | Route | Description |

|--------|-------|-------------|

| GET | / | Displays the contact form |

| POST | /contact | Processes the submitted contact form |



\## Installation and Setup



1\. Install Node.js.

2\. Open the project folder in the terminal.

3\. Install dependencies:



```bash

npm install

```



4\. Start the server:



```bash

node app.js

```



5\. Open the application in your browser:



```text

http://localhost:3003

```



\## How It Works

1\. The user opens the contact form.

2\. The user enters their name, email, and message.

3\. The form submits the data to the `/contact` route.

4\. Express.js receives the submitted data.

5\. A thank-you message is displayed.



\## Learning Outcomes

\- Understanding Express.js server setup.

\- Creating routes using Express.js.

\- Handling HTML form submissions.

\- Using EJS as a template engine.

\- Serving static CSS and JavaScript files.



\## Author

Provins Kumar

