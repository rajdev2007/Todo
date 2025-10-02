import { useState } from "react"

export function CreateTodo(){
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    return <div>
        <input style={{
          padding: "8px 12px",
          width: "250px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          fontSize: "16px",
          outline: "none"
        }} onChange={function(e){
            const value = e.target.value;
            setTitle(e.target.value);
        }} type="text" placeholder="title"></input> <br></br>
        <input style={{
          padding: "8px 12px",
          width: "250px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          fontSize: "16px",
          outline: "none"
        }} onChange={function(e){
            const value = e.target.value;
            setDescription(e.target.value);
        }} type="text" placeholder="description"></input> <br></br>

        <button style={{
          padding: "10px 20px",
          width: "278px",
          fontSize: "16px",
          border: "none",
          borderRadius: "5px",
          backgroundColor: "#007bff",
          color: "white",
          cursor: "pointer"
        }} onClick={() => {
            fetch("http://localhost:3001/todo", {
                method: "POST",
                body: JSON.stringify({
                    title: title,
                    description: description
                }),
                headers: {
                    "content-type": "application/json"
                }
            })
        }}>Add a Todo</button>
    </div>
}