import { useState } from "react";

export const TodoForm = ({onAddToDo}) =>{
    const [inputValue, setInputValue] = useState({});

    const handleInputChange = (value)=>{
      setInputValue({id:value, content:value, checked:false});
    }

    const handleFormSubmit = (e) =>{
        e.preventDefault();
        onAddToDo(inputValue);
        setInputValue({id:"", content:"", checked:false});
    }
    return(

        <form onSubmit={handleFormSubmit}>
            <input type="text" id="myInput"
            autoComplete="off"
            value={inputValue.content}
            onChange={(event) =>{handleInputChange(event.target.value)}}
            />
            <button type="submit" className="addBtn">Add</button>
        </form>
    )
}