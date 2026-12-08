\# Task 4 – User Registration Form with Advanced Validation



\## Project Overview



This project is a user registration web application developed using Node.js, Express.js, and EJS.



It allows users to register by entering their name, email, password, and confirm password. The application performs server-side validation to ensure that the submitted information meets the required conditions.



\## Features



\- User registration form.

\- Required field validation.

\- Name validation (minimum 3 characters).

\- Email format validation.

\- Strong password validation.

\- Confirm password matching.

\- Duplicate email detection.

\- Error messages for invalid inputs.

\- Success page after registration.

\- Temporary in-memory user storage.

\- Responsive user interface.



\## Technologies Used



\- HTML5

\- CSS3

\- JavaScript

\- Node.js

\- Express.js

\- EJS



\## Project Structure



```text

Task\_4/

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

&#x20;   ├── index.ejs

&#x20;   └── success.ejs

```



\## Application Routes



| Method | Route | Description |

|--------|-------|-------------|

| GET | / | Displays the registration form |

| POST | /register | Validates and processes registration |



\## Validation Rules



1\. All fields are required.

2\. Name must contain at least 3 characters.

3\. Email must follow a valid email format.

4\. Password must contain at least 8 characters.

5\. Password must include uppercase and lowercase letters.

6\. Password must include a number and a special character.

7\. Password and confirm password must match.

8\. Duplicate email registration is not allowed.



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

http://localhost:3004

```



\## How It Works



1\. The user opens the registration page.

2\. The user enters registration details.

3\. The form submits data to the `/register` route.

4\. Express.js validates the submitted information.

5\. If validation fails, an appropriate error message appears.

6\. If all validations pass, the user is temporarily stored in memory.

7\. A success page displays the registered user's name and email.



\## Learning Outcomes



\- Understanding Express.js routing.

\- Handling form submissions.

\- Implementing server-side validation.

\- Working with regular expressions.

\- Managing temporary data using JavaScript arrays.

\- Rendering dynamic pages using EJS.



\## Note



User information is stored temporarily in a JavaScript array. Data is not permanently saved in a database and will be lost when the server restarts.



\## Author



Provins Kumar

