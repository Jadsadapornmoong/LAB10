import express, { Request, Response } from "express";
import session from "express-session";
import path from "path";
import { seedUsers, addTodo, deleteTodo } from "./data/seed"; 
import { requireLogin } from "./middleware/requireLogin";
import { login, todos, deleteitem, additem, logout } from "./controller";

const app = express();
const PORT = 3000;

/** Step 1: Configure Express + EJS + Static files */
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(process.cwd(), "public")));
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));

/** Step 2: Configure session middleware (MemoryStore) */
app.use(
  session({
    secret: "replace-with-a-strong-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 60*60*1000 }
  })
);

// home page
app.get("/", (req: Request, res: Response) => {
  res.render("index", { error: req.query.q === "need-login" ? "Please login first" : null });
});

/** Step 3-6: Routes with Controllers */
app.post("/login", login);
app.get("/todos", requireLogin, todos);
app.post("/add", requireLogin, additem);
app.post("/delete", requireLogin, deleteitem);
app.post("/logout", logout);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});