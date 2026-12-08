\# Task 6 – User Authentication System with MongoDB



\## Project Overview



This project is a secure User Authentication System developed using Node.js, Express.js, MongoDB, Mongoose, and EJS.



It allows users to register, log in, access a protected dashboard, view their profile information, and log out securely.



User passwords are hashed using bcryptjs before being stored in MongoDB.



\## Features



\- User registration and login.

\- MongoDB database integration.

\- Password hashing using bcryptjs.

\- Password verification during login.

\- Session-based authentication.

\- MongoDB session storage.

\- Protected dashboard.

\- Authentication middleware.

\- Protected user profile API.

\- Logout functionality.

\- Server-side form validation.

\- Error handling.



\## Technologies Used



\- HTML5

\- CSS3

\- JavaScript

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose

\- EJS

\- bcryptjs

\- express-session

\- connect-mongo

\- dotenv



\## Project Structure



```text

Task\_6/

│

├── models/

│   └── User.js

│

├── public/

│   ├── css/

│   │   └── style.css

│   │

│   └── js/

│       └── main.js

│

├── views/

│   ├── dashboard.ejs

│   ├── login.ejs

│   └── register.ejs

│

├── .env

├── .gitignore

├── app.js

├── package.json

└── package-lock.json

```



\## Application Routes



| Method | Route | Description |

|--------|-------|-------------|

| GET | / | Redirects to login or dashboard |

| GET | /register | Displays registration page |

| POST | /register | Registers a new user |

| GET | /login | Displays login page |

| POST | /login | Authenticates user |

| GET | /dashboard | Displays protected dashboard |

| GET | /api/profile | Returns authenticated user profile |

| POST | /logout | Logs out the current user |



\## Installation and Setup



\### 1. Install Dependencies



Open the project folder in the terminal and run:



```bash

npm install

```



\### 2. Configure Environment Variables



Create a `.env` file in the project root directory.



Add the following configuration:



```env

PORT=3006

MONGO\_URI=your\_mongodb\_connection\_string

SESSION\_SECRET=your\_secure\_session\_secret

```



Replace the MongoDB URI with your own database connection string.



Never share your actual database credentials or session secret.



\### 3. Start the Server



```bash

node app.js

```



\### 4. Open the Application



Visit:



```text

http://localhost:3006

```



\## How It Works



1\. A new user opens the registration page.

2\. The user enters their name, email, password, and confirm password.

3\. The server validates the submitted information.

4\. The password is hashed using bcryptjs.

5\. User information is stored in MongoDB.

6\. The registered user can log in using their credentials.

7\. A session is created after successful authentication.

8\. Authenticated users can access the protected dashboard.

9\. Users can log out to destroy their session.



\## Security Features



\- Password hashing using bcryptjs.

\- Session-based authentication.

\- Protected routes using authentication middleware.

\- Server-side input validation.

\- MongoDB-backed session storage.

\- Environment variables for sensitive configuration.

\- Session regeneration after successful login.



\## Learning Outcomes



\- Understanding user authentication.

\- Connecting Node.js applications with MongoDB.

\- Creating Mongoose models.

\- Implementing password hashing.

\- Managing user sessions.

\- Protecting application routes.

\- Working with environment variables.

\- Building login and registration systems.



\## Important Note



The application requires a valid MongoDB connection and properly configured environment variables to run.



The `.env` file contains sensitive information and must not be uploaded to GitHub.



\## Author



Provins Kumar

```



\### Step 2: Save aur GitHub par push karo



Notepad mein `Ctrl + S` dabao, phir close kar do.



\*\*Pehle check karo ki `.env` Git mein track nahi ho rahi:\*\*



```powershell

git status --short

```



Agar `.env` output mein nahi hai, toh ye commands run karo:



```powershell

git add README.md

git commit -m "Add Task 6 documentation"

cd ..\\..

git push

```



Agar `.env` output mein dikhe, toh commit mat karna—mujhe output bhejna.



Task 6 mein database credentials ki security ka dhyan rakhna bahut zaroor

