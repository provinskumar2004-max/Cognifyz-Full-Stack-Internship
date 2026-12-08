\# Task 8 – TaskFlow: Secure Task Management System



\## 📌 Project Overview



TaskFlow is a secure task management web application developed using Node.js, Express.js, and EJS.



The application allows an authenticated administrator to manage daily tasks, search tasks, upload attachments, download files, and track task completion status.



It includes session-based authentication, login rate limiting, file validation, and security middleware.



\## ✨ Features



\- Secure Admin Login

\- Session-Based Authentication

\- Protected Dashboard

\- Add New Tasks

\- Delete Tasks

\- Mark Tasks as Completed or Incomplete

\- Search Tasks by Title

\- Upload Task Attachments

\- Download Uploaded Files

\- File Size and Extension Validation

\- Login Rate Limiting

\- Helmet Security Middleware

\- Automatic Upload Directory Creation

\- Error Handling



\## 🛠️ Technologies Used



\*\*Backend:\*\*

\- Node.js

\- Express.js



\*\*Frontend:\*\*

\- HTML

\- CSS

\- JavaScript

\- EJS



\*\*Packages:\*\*

\- express-session

\- multer

\- helmet

\- express-rate-limit

\- dotenv



\## 📂 Project Structure



```text

Task\_8/

│

├── public/

│   ├── css/

│   │   └── style.css

│   └── js/

│       └── script.js

│

├── views/

│   ├── index.ejs

│   └── dashboard.ejs

│

├── uploads/

│

├── .env

├── .gitignore

├── app.js

├── package.json

└── package-lock.json

```



\## 🔐 Authentication



The application uses session-based authentication.



Admin credentials are configured through environment variables:



\- ADMIN\_USERNAME

\- ADMIN\_PASSWORD

\- SESSION\_SECRET



Unauthenticated users cannot access the dashboard or task management routes.



\## 📎 File Upload System



Multer is used to upload and store task attachments.



\*\*Allowed file formats:\*\*

\- PDF

\- PNG

\- JPG

\- JPEG

\- TXT



\*\*Maximum file size:\*\* 2 MB



Uploaded files are stored in the `uploads` directory. Only authenticated users can download attachments.



\## 🚀 Application Routes



| Method | Route | Description |

|---|---|---|

| GET | `/` | Display login page |

| POST | `/login` | Authenticate admin |

| GET | `/dashboard` | Display task dashboard |

| POST | `/tasks/add` | Add a new task |

| POST | `/tasks/toggle/:id` | Update task completion |

| POST | `/tasks/delete/:id` | Delete a task |

| GET | `/uploads/:filename` | Download attachment |

| POST | `/logout` | Logout admin |



\## ⚙️ Installation and Setup



\### 1. Clone the Repository



```bash

git clone https://github.com/provinskumar2004-max/Cognifyz-Full-Stack-Internship.git

```



\### 2. Navigate to Task 8



```bash

cd Cognifyz-Full-Stack-Internship/Level\_4\_Expert/Task\_8

```



\### 3. Install Dependencies



```bash

npm install

```



\### 4. Configure Environment Variables



Create a `.env` file in the Task\_8 directory:



```env

PORT=3008

SESSION\_SECRET=your\_secure\_session\_secret

ADMIN\_USERNAME=admin

ADMIN\_PASSWORD=your\_secure\_password

NODE\_ENV=development

```



Replace the example credentials with your own secure values.



\*\*Important:\*\* Never upload your `.env` file or real credentials to GitHub.



\### 5. Start the Application



```bash

node app.js

```



\### 6. Open in Browser



```text

http://localhost:3008

```



\## 🛡️ Security Features



\- Helmet for HTTP security headers.

\- Express sessions for authentication.

\- HTTP-only session

