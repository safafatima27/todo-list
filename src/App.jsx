import { useState } from 'react'
import './App.css'
import { TodoDateNdTime } from "./TodoDateNdTime";
import { TodoForm } from "./TodoForm";
import { TodoList } from './TodoList';
import { getLocalStorage, setLocalStorage } from './LocalStorage';


export const App = () =>{

  const [task, setTask] = useState(() =>getLocalStorage());
  const [editingId, setEditingId] = useState(null);
  const [newText, setNewText] = useState("");


  const handleFormSubmit = (inputValue)=>{
    const {id, checked, content} = inputValue;
    if(!content) return;
    // if(task.includes(inputValue)) return;
    const ifTodoItemMatched = task.find((currTask)=> currTask.content == content);
    if(ifTodoItemMatched) return;
    setTask((prevTask) => [ ...prevTask, {id, checked, content}] )
  };
  //add localStorage
  setLocalStorage(task);
 
  //Delete task
  const handleDltTask =(value) =>{
    const handledTask = task.filter((currElem) => currElem.content != value)
    setTask(handledTask);
  }

  //Clear all todo
  const handleClearAll = () =>{    
    setTask([])
  }
  //Add Checked, unchecked functionality
  const handleCheckTask = (value) =>{
    const updatedTask = task.map((currTask)=>{
      if(currTask.content == value){
        return{...currTask, checked:!currTask.checked}
      }
      else{
        return currTask;
      }
    })
    setTask(updatedTask)
  }
  const handleEditTodo = (id, newContent)=>{
      const isDuplicate = task.some(
        (currTask) => currTask.content === newContent && currTask.id !== id
      );

      if (isDuplicate) {
        return; // do nothing if duplicate
      }
    setTask((prev) =>
      prev.map((currTask) =>
        currTask.id === id ? { ...currTask, content: newContent, id: newContent } : currTask
      )
    );
    setEditingId(null);
    setNewText("");
  }
  return(
    <section className='toDoListAppContainer'>
      <h2>To Do List App</h2>
      <TodoDateNdTime/>
      <div className='todoContainer'>
        <TodoForm onAddToDo={handleFormSubmit} />
        <div className='listContainer'>
          <ul>
            {
              task.map((currTask) =>{
                return (
                  <TodoList 
                  key={currTask.id}
                  data={currTask.content}
                  checked={currTask.checked}
                  task={task}
                  todo={currTask}
                  checkedTodo={handleCheckTask}
                  deleteTodo={handleDltTask}
                  editTodo={handleEditTodo}                   
                  editingId={editingId}
                  setEditingId={setEditingId}
                  newText={newText}
                  setNewText={setNewText}/>
                );
              })
            }
          </ul>
        </div>
      </div>
      <section>
        <button className="clear-all" onClick={handleClearAll} >Clear All</button>
      </section>
    </section>
  )
}