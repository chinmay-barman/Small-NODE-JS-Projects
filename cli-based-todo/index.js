const fs = require('fs');

const filePath = 'todos.json';

function getTodos(){
    let data = fs.readFileSync(filePath, 'utf8');
    let todos = JSON.parse(data);
    return todos;
}
function addTodo(){
    let todos = getTodos();
    const todo = {
        id: todos.length+1,
        title: process.argv[3],
        completed: false
    }
    if(!todo.title){
        console.log("No input Provided!, Please Provide a todo item.")
    }else{
        todos.push(todo);

        fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
    }
}
function deleteTodo(){
    let todos = getTodos();
    if(process.argv[3]>todos.length || process.argv[3]<=0){
        console.log(`No todo found with id: ${process.argv[3]}`);
    }
    else if(process.argv[3] === undefined){
        console.log("No id provided!, Provide the id of the todo you want to delete.");
    }
    else{
        todos.splice(process.argv[3]-1, 1);
        console.log(`Todo with ${process.argv[3]} has been deleted successfully!`);
        for(let i=0;i<todos.length;i++){
            todos[i].id =i+1;
        }
        fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
    }
}
function listTodos(){
    let todos = getTodos();
    if(todos.length ===0){
        console.log("No todos Found");
    }
    else{
        console.log("Todo List:");
        console.log("----------");
        for(let i=0;i<todos.length;i++){
            console.log(`${todos[i].id}: ${todos[i].title} => ${todos[i].completed? "Completed" : "Pending"}`);
        }
        console.log("----------");
    }
}
function editTodo(){
    let todos = getTodos();
    if(process.argv[3]>todos.length || process.argv[3]<=0){
        console.log(`No todo found with id: ${process.argv[3]}`);
    }
    else if(process.argv[3] === undefined){
        console.log("No id provided!, provide the id of the todo you want to edit.");
    }
    else{
        todos[process.argv[3]-1].title = process.argv[4];
        console.log(`Todo with id ${process.argv[3]} has been updated successfully!`);
        fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
    }
}
function markTodo(){
    let todos=getTodos();
    if(process.argv[3]>todos.length || process.argv[3]<=0){
        console.log(`No Todo found with id: ${process.argv[3]}`);
    }
    else if(process.argv[3] === undefined){
        console.log("No if provided!, provide the id of the todo you want to mark as completed.");
    }
    else{
        todos[process.argv[3]-1].completed =true;
        console.log(`Congratulations! you have completed the todo with id: ${process.argv[3]}`);
        fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
    }
}
function unmarkTodo(){
    let todos=getTodos();
    if(process.argv[3]>todos.length || process.argv[3]<=0){
        console.log(`No Todo found with id: ${process.argv[3]}`);
    }
    else if(process.argv[3] === undefined){
        console.log("No if provided!, provide the id of the todo you want to mark as completed.");
    }
    else{
        todos[process.argv[3]-1].completed =false;
        console.log(`You have unmarked the todo with id: ${process.argv[3]}`);
        fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
    }
}
function clearTodos(){
    fs.writeFileSync(filePath, JSON.stringify([]));
    console.log("All todos have been cleared!");
}
if(process.argv[2] === 'add'){
    addTodo();
}
else if(process.argv[2] === 'list'){
    listTodos();
}
else if(process.argv[2] === 'delete'){
    deleteTodo();
}
else if(process.argv[2] === 'edit'){
    editTodo();
}
else if(process.argv[2] === 'mark'){
    markTodo();
}
else if(process.argv[2] === 'unmark'){
    unmarkTodo();
}
else if(process.argv[2] === 'clear'){
    clearTodos();
}