import express, { Request, Response } from "express";
import { seedUsers, addTodo, deleteTodo,getTodos } from "./data/seed";

export const login = (req: Request, res: Response) => {
const username = (req.body.username ?? "").toString().trim();
const password = (req.body.password ?? "").toString();
const user = seedUsers.find(
(u) => u.username === username && u.password === password
);
if (!user) return res.redirect("/?q=invalid");
req.session.userId = user.id;
req.session.username = user.username;
res.redirect("/todos");};

export const todos = (req: Request, res: Response) => {
    res.render("list", {
listTitle: "Today",
items: getTodos(),
username: req.session.username,
})
};

export const additem =(req: Request, res: Response) => {
const name = (req.body.newItem ?? "").toString().trim();
if (name) addTodo(name);
res.redirect("/todos")
};


export const deleteitem = (req: Request, res: Response) => {
const id = Number(req.body.checkbox);
if (!Number.isNaN(id)) deleteTodo(id);
res.redirect("/todos");
};


export const logout = (req: Request, res: Response) => {
req.session.destroy(() => res.redirect("/"));
};