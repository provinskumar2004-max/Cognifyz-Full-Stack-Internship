\# Task 5 – REST API Based Task Management System



\## Project Overview



This project is a Task Management System developed using Node.js, Express.js, HTML, CSS, and JavaScript.



It provides RESTful API endpoints to create, read, update, and delete tasks. The frontend communicates with the backend API to manage tasks.



\## Features



\- Create new tasks.

\- Fetch all tasks.

\- Fetch a specific task by ID.

\- Update task title and completion status.

\- Delete tasks.

\- JSON request and response handling.

\- Input validation.

\- Error handling for tasks that do not exist.

\- Simple and responsive frontend interface.



\## Technologies Used



\- HTML5

\- CSS3

\- JavaScript

\- Node.js

\- Express.js

\- REST API

\- JSON



\## Project Structure



```text

Task\_5/

│

├── app.js

├── package.json

├── package-lock.json

│

└── public/

&#x20;   ├── index.html

&#x20;   │

&#x20;   ├── css/

&#x20;   │   └── style.css

&#x20;   │

&#x20;   └── js/

&#x20;       └── app.js

```



\## API Endpoints



| HTTP Method | Endpoint | Description |

|-------------|----------|-------------|

| GET | /api/tasks | Fetch all tasks |

| GET | /api/tasks/:id | Fetch a specific task |

| POST | /api/tasks | Create a new task |

| PUT | /api/tasks/:id | Update an existing task |

| DELETE | /api/tasks/:id | Delete a task |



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



5\. Open the application:



```text

http://localhost:3005

```



\## Sample Task Data



The application starts with three sample tasks:



\- Learn JavaScript

\- Learn Node.js

\- Practice REST API



\## How It Works



1\. The frontend loads from the public folder.

2\. JavaScript sends HTTP requests to the Express.js API.

3\. The backend processes the requested operation.

4\. Tasks are created, retrieved, updated, or deleted.

5\. The server returns JSON responses.



\## Learning Outcomes



\- Understanding REST API architecture.

\- Implementing CRUD operations.

\- Creating API routes using Express.js.

\- Handling JSON data.

\- Validating user input.

\- Connecting frontend JavaScript with backend APIs.



\## Note



Tasks are stored temporarily in a JavaScript array. Data is not permanently saved in a database and will be lost when the server restarts.



\## Author



Provins Kumar

