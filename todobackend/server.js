const express = require("express");
const app = express();
const dbo = require("./db");
const Todo = require("./models/todoModel");
const cors = require("cors");
app.use(cors());
app.use(express.json());

// const todos = [];
dbo.getDatabase();
//get all items--------------------------------------------------------------------------------------------------------------
app.get("/getAll", async (req, res) => {
  try {
    const todoInfo = await Todo.find();
    res.status(200).json(todoInfo);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

//to add a new item to the list----------------------------------------------------------------------------------------------
app.post("/add", async (req, res) => {
  const { title, description } = req.body;
  try {
    const newTodo = new Todo({ title, description });
    await newTodo.save();
    res.status(200).json(newTodo);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

//update an item-------------------------------------------------------------------------------------------------------------
app.put("/update/:id", async (req, res) => {
  try {
    const { title, description } = req.body;
    const id = req.params.id;
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { title, description },
      { new: true }
    );
    if (!updatedTodo) {
      res.status(404).json({ message: "Not found" });
    }
    res.status(200).json(updatedTodo);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

//delete an item-------------------------------------------------------------------------------------------------------------
app.delete("/delete/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running");
});
