\# Task 2 – User Registration Form with Validation



\## Overview

This project is a user registration application developed using Node.js, Express.js, EJS, HTML, CSS, and JavaScript. It allows users to submit their registration details through a form and validates the information on the server.



\## Objective

The objective of this task is to understand form handling, server-side validation, Express.js routing, and dynamic page rendering using EJS.



\## Features

\- User registration form.

\- Name validation (minimum 3 characters).

\- Email format validation.

\- Password length validation (minimum 8 characters).

\- Confirm password matching.

\- Empty field validation.

\- Dynamic success page after successful registration.

\- Custom CSS styling and JavaScript functionality.



\## Technologies Used

\- HTML5

\- CSS3

\- JavaScript

\- Node.js

\- Express.js

\- EJS



\## Project Structure



```text

Task\_2/

│

├── app.js

├── package.json

├── package-lock.json

│

├── public/

│   ├── css/

│   │   └── style.css

│   └── js/

│       └── script.js

│

└── views/

&#x20;   ├── index.ejs

&#x20;   └── success.ejs

```



\## Routes



| Method | Route | Description |

|--------|-------|-------------|

| GET | `/` | Displays the registration form |

| POST | `/submit` | Validates registration details and displays the success page |



\## Installation and Setup



1\. Clone the repository.

2\. Open the Task\_2 folder in the terminal.

3\. Install dependencies:



```bash

npm install

```



4\. Start the server:



```bash

node app.js

```



5\. Open your browser and visit:



```text

http://localhost:3000

```



\## Validation Rules

\- All fields are required.

\- Name must contain at least 3 characters.

\- Email must have a valid format.

\- Password must contain at least 8 characters.

\- Password and confirm password must match.



\## Learning Outcomes

\- Understanding Express.js routes.

\- Handling HTML form submissions.

\- Implementing server-side validation.

\- Working with EJS templates.

\- Rendering dynamic success pages.



\## Developer

\*\*Provins Kumar\*\*



GitHub: \[provinskumar2004-max](https://github.com/provinskumar2004-max)



\*\*Internship:\*\* Cognifyz Technologies – Full Stack Development Internship



