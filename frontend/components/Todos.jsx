export function Todos({todos}){
    return (
        <div>
        {todos.map(function(todo){
            return (
            <div>
            <h1>{todo.title}</h1>
            <h2>{todo.description}</h2>
            <button onClick={() => {
            fetch("http://localhost:3001/completed", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
            },
                body: JSON.stringify({
                id: todo._id,
            }),
            })
            .then(res => res.json())
        }}
        >
        {todo.completed ? "Completed" : "Mark as completed"}
        </button>

                    </div> )
                })}
                </div>
            ) 
        }