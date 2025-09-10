require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require('./config/db.js');
const authRoutes = require("./routes/authRoutes.js")
const incomeRoutes = require("./routes/incomeRoutes.js");
const expenseRoute = require("./routes/expenseRoutes.js");
const dashBoardRoute = require("./routes/dashboardRoutes.js")
const app = express();

app.use(cors({origin:process.env.CLIENT_URL || "*",
    methods:["GET","POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());
connectDB();

app.get("/",(req,res)=>{
    res.send("welcome")
})

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/income", incomeRoutes);
app.use("/api/v1/expense", expenseRoute);
app.use("/api/v1/dashboard", dashBoardRoute);
//Server uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
 


const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));