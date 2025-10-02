const mogoose = require("mongoose");

mogoose.connect("mongodb+srv://rajvibes2007_db_user:QQcc%40123@cluster0.s4xc7k9.mongodb.net/todos")

const todoSchema = mogoose.Schema({
    title: String,
    description: String,
    completed: {
        type: Boolean,
        default: false
    }
})

const todo = mogoose.model("todos", todoSchema);

module.exports= {
    todo
}