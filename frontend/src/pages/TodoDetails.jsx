import {useEffect,useState} from "react";

import {useSearchParams,Link} from "react-router-dom";

import API from "../services/api";

function TodoDetails(){

    const[todo,setTodo]=useState(null);

    const[params]=useSearchParams();

    const id=params.get("id");

    useEffect(()=>{

        API.get(`/todos/${id}`)
        .then(res=>setTodo(res.data));

    },[id])

    if(!todo)
        return <h2>Loading...</h2>

    return(

        <div>

            <h1>Todo Details</h1>

            <h2>{todo.title}</h2>

            <p>{todo.description}</p>

            <p>

                Status :

                {todo.completed?"Completed":"Pending"}

            </p>

            <Link to="/">Back</Link>

        </div>

    )

}

export default TodoDetails;