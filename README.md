# KharchaTracker - Personal Expense Tracker

A full-stack Node.js + Express + MongoDB application for tracking daily expenses. The project features a premium, modern Yellow & White themed user interface with an integrated interactive category breakdown chart (using Chart.js), real-time dynamic CRUD operations, Indian Rupee (₹) formatting, a custom-crafted SVG logo, and clean vector icons (no emojis).

Designed specifically for college internship projects and submissions.

---

## 📂 Project Structure

```text
Self expense tracker/
│
├── config/
│   └── db.js                 # MongoDB database connection logic
│
├── controllers/
│   └── expenseController.js  # CRUD controller logic for expenses
│
├── middleware/
│   ├── errorHandler.js       # Global error boundary handler
│   └── validateRequest.js    # Payload validator for fields
│
├── models/
│   └── Expense.js            # Expense model schema (amount, category, date, description)
│
├── public/                   # Frontend assets
│   ├── logo.svg              # Custom yellow & white SVG vector logo
│   ├── index.html            # Tracker dashboard UI
│   ├── style.css             # Premium Yellow & White light-theme stylesheet
│   └── app.js                # Frontend API request, render, and Chart.js logic
│
├── routes/
│   └── expenseRoutes.js      # Expense routes mapping endpoints to controllers
│
├── .env                      # Environment configurations (Port, DB URI)
├── package.json              # Server dependencies and start scripts
├── server.js                 # Main application entry point & static files server
├── postman_collection.json   # Exported JSON collection for API testing
└── README.md                 # Project documentation & presentation materials
```

---

## 📢 Short Presentation Guide (For Slides/Viva)
* **What is KharchaTracker?** A web application designed to help individuals monitor, filter, and analyze their daily financial outflows.
* **Tech Stack**: Built using **Node.js** and **Express.js** for the backend API, **Mongoose** and **MongoDB** as the database layer, and modern **Vanilla HTML/CSS/JavaScript** (featuring Outfit typography, glassmorphism, and Lucide icons) for the frontend client.
* **Key Architecture**: Follows the **MVC (Model-View-Controller)** pattern separating data schemas, endpoint routing, requests handling, and client presentation.
* **Unique Features**:
  * **Visual Chart Breakdown**: Dynamic category distribution doughnut chart rendered with Chart.js using custom color coding for various expense categories (e.g. Amber for Chai & Snacks, Rickshaw Yellow for Travel, Kirana Green for Groceries, PG Blue for Rent).
  * **Validation & Errors**: Robust backend validation preventing invalid entries (negative amounts) and clean JSON error middleware.
  * **Single-Process Deployment**: The Express server serves both the REST API endpoints and the static UI files, simplifying operations.
  * **Professional Custom Logo**: Custom-designed yellow and white SVG vector logo representing the Indian Rupee symbol intersecting with a tracking graph.
  * **Professional Vector Icons**: Integrated Lucide Icon library to support vector assets, keeping the UI completely free of emojis.

---

## 🛠️ Step-by-Step Local Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.x or higher)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally on port `27017` (or a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cloud URI).

### 1. Open Terminal in Project Folder
Open your command prompt or terminal in the project directory:
```bash
cd "C:\Users\Hp\OneDrive\Documents\College Internship\task 3\Self expense tracker"
```

### 2. Install Dependencies
Run npm install to retrieve required backend packages:
```bash
npm install
```
*This installs: `express`, `mongoose`, `cors`, `dotenv`, and `nodemon`.*

### 3. Verify Environment Variables (`.env`)
Ensure that the `.env` file exists and is populated with:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
```

### 4. Run the Project
* **For Development (hot-reload with nodemon)**:
  ```bash
  npm run dev
  ```
* **For Production (standard launch)**:
  ```bash
  npm start
  ```

Look for the following log output in your terminal to confirm successful startup:
```text
MongoDB Connected Successfully: 127.0.0.1
Server is running on port 5000
```

### 5. Access the Web UI
Open your browser and navigate to: **[http://localhost:5000](http://localhost:5000)** to view the dashboard!

---

## 📊 API Documentation

All API endpoints reside under the `/api/expenses` prefix. Responses are returned in standard JSON format.

| Method | Endpoint | Description | Request Body (JSON) | Success Code |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/api/expenses` | Add a new expense | `{ "amount": Number, "category": String, "date": Date, "description": String }` | `201 Created` |
| **GET** | `/api/expenses` | View all expenses (newest first) | None | `200 OK` |
| **PUT** | `/api/expenses/:id` | Update an existing expense by ID | `{ "amount": Number, "category": String, "date": Date, "description": String }` | `200 OK` |
| **DELETE**| `/api/expenses/:id` | Delete an expense by ID | None | `200 OK` |
| **GET** | `/api/expenses/category/:category` | Filter expenses by category | None | `200 OK` |

---

## 🧪 Postman Testing Guide

We have included a pre-configured **[postman_collection.json](file:///C:/Users/Hp/OneDrive/Documents/College%20Internship/task%203/Self%20expense%20tracker/postman_collection.json)** file at the root level of the project.

### How to Import and Test:
1. Open **Postman**.
2. Click **Import** in the top-left corner and choose the `postman_collection.json` file.
3. Once imported, you will see a folder named **"KharchaTracker API Collection (No Auth)"** containing requests for all endpoints.
4. **Test Routes**: You can execute the `Add Expense` request, get all transactions, update details, or delete items.

---

## 📝 Sample Mock Data (For Quick Seeding)

Add these sample entries to test the dynamic calculations:
- **Amount**: `220` | **Category**: `Chai & Snacks` | **Description**: `Evening tapri tea and biscuits with peers`
- **Amount**: `450` | **Category**: `Auto & Cab` | **Description**: `Auto-rickshaw ride from college to metro`
- **Amount**: `1800` | **Category**: `Groceries` | **Description**: `Weekly hostel room groceries restocking`
- **Amount**: `7500` | **Category**: `Rent & Stay` | **Description**: `PG rent payment`
- **Amount**: `499` | **Category**: `Bills & Recharge` | **Description**: `Mobile data internet plan recharge`

---

## 🐙 GitHub Repository Upload Steps

To upload the project code to GitHub, run the following commands in the project's root folder (`Self expense tracker`):

```bash
# Initialize git repository
git init

# Create gitignore to exclude heavy node_modules and env configurations
echo "node_modules/\n.env" > .gitignore

# Add all project folders
git add .

# Create initial commit
git commit -m "Initial commit: Complete Expense Tracker with Yellow-White UI, Chart.js, and Lucide Icons"

# Setup main branch
git branch -M main

# Link to remote repository
# (Replace with your actual GitHub username and repository name)
git remote add origin https://github.com/yourusername/expense-tracker.git

# Push your code
git push -u origin main
```

---

## 🎓 Viva Questions & Answers (Project Submission Prep)

#### Q1. What is Node.js, and why is it used in the backend?
**Ans.** Node.js is an open-source, cross-platform runtime environment that allows developers to run JavaScript code on the server side. It is built on Google Chrome's V8 JavaScript engine and uses an event-driven, non-blocking I/O model, making it lightweight and efficient for building scalable network applications like REST APIs.

#### Q2. Explain the purpose of Express.js.
**Ans.** Express.js is a minimal and flexible web application framework for Node.js. It provides a robust set of features to handle HTTP routes, request/response cycles, middlewares, static file serving, and JSON mapping, making API development faster and cleaner than writing raw Node.js HTTP servers.

#### Q3. What is MongoDB, and how does it differ from SQL databases?
**Ans.** MongoDB is a NoSQL, document-oriented database. Unlike relational databases (SQL) which store data in rows and columns across tables, MongoDB stores data in flexible, JSON-like BSON documents. This structure maps perfectly to JavaScript objects in Node.js, allows schemas to evolve dynamically, and scales out horizontally.

#### Q4. What is Mongoose, and why did you use it in the project?
**Ans.** Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It acts as a bridge, allowing developers to define schemas with strict validation rules, cast variables automatically, run queries, and map database collections to JavaScript models.

#### Q5. Explain the MVC architecture folder structure in your project.
**Ans.** MVC stands for Model-View-Controller:
* **Model** (`models/Expense.js`): Defines the schema structure and validations for data (Amount, Category, Date, etc.) stored in MongoDB.
* **View** (`public/index.html`): The client-side visual interface displayed in the web browser.
* **Controller** (`controllers/expenseController.js`): Contains the business logic, handles incoming HTTP requests, queries the database, and formats JSON outputs.
* *(Note: Routes map the URL endpoints to specific controllers).*

#### Q6. What is the role of `.env` file and `dotenv` package?
**Ans.** The `.env` file stores environment-specific configuration variables (like server port and database connection URIs) separate from the source code. The `dotenv` package loads these variables into Node.js's `process.env` object at startup, which secures sensitive credentials and prevents them from being leaked on GitHub.

#### Q7. What are Middlewares in Express? Give examples from your project.
**Ans.** Middlewares are functions that have access to the request (`req`), response (`res`), and next (`next`) middleware function in the application's request-response cycle. Examples in this project:
1. `express.json()`: Parses incoming JSON request bodies.
2. `cors()`: Enables cross-origin resource access.
3. `validateExpense`: Validates that expense amounts are positive numbers and categories exist before passing execution to controllers.
4. `errorHandler`: Intercepts unhandled controller errors and sends formatted status codes to client.

#### Q8. Why is `nodemon` used during development?
**Ans.** `nodemon` is a utility tool that monitors files for modifications. When files change in the workspace, `nodemon` automatically restarts the Node.js process, saving the developer from manually restarting the server in the command line after every minor code edit.

#### Q9. How does the Category Filter query work on MongoDB?
**Ans.** In the `getExpensesByCategory` controller, we use the Mongoose `find()` method passing a query object with a regular expression: `category: { $regex: new RegExp('^' + category + '$', 'i') }`. The `i` flag tells MongoDB to perform a case-insensitive search, returning matching records even if text casing differs.

#### Q10. What is CORS and why is it important?
**Ans.** CORS stands for Cross-Origin Resource Sharing. It is a security mechanism enforced by web browsers that restricts web pages from requesting resources from a domain different from the one that served the web page. Adding the `cors()` middleware in Express allows browsers to safely make AJAX requests to our API endpoints.
