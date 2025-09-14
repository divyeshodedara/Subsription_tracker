import express from "express";
import dotenv from "dotenv";
dotenv.config();
import userRouter from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import subscriptionRouterfrom from  "./routes/subscription.routes.js";
import connectToDatabase from "./database/mongodb.js";
import errorMiddlewere from "./middlewere/errorMiddlewere.js";
import arcjetMiddlewere from "./middlewere/arcjet.middlewere.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(errorMiddlewere)
app.use(express.json())
app.use(express.urlencoded({extended : false }))
app.use(cookieParser())
app.use(arcjetMiddlewere)

app.use((req, res, next) => {
    console.log(`[${req.method}] ${req.originalUrl}`);
    next();
  });

app.use("/api/v1/auth",authRoutes)
app.use("/api/v1/users",userRouter)
app.use("/api/v1/subscriptions",subscriptionRouterfrom)

app.listen(process.env.PORT, async ()=> {
    console.log(`subscription tracker api is running on http://localhost:${process.env.PORT}`)
    await connectToDatabase();
})

export default app;