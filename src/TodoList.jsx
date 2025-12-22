import { FaCheck } from "react-icons/fa"
import { MdDelete } from "react-icons/md"
import { MdEdit } from "react-icons/md"
import { FaSave } from "react-icons/fa";
export const TodoList = ({data, deleteTodo, checked,
  checkedTodo, editTodo, todo, editingId, setEditingId,
  newText, setNewText, task
 }) =>{
  const isEditing = editingId === todo.id;
    return(
        <li className='itemDiv'>
          {isEditing ? (
            <input
              className="editInput"
              type="text"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
            />
          ) : (
            <span className={checked ? "checkList" : "notCheckList"}>{data}</span>
          )}
          <div className="BtnContiner">
            {isEditing ? (
              // <button className="saveBtn" onClick={() => editTodo(todo.id, newText)}><FaSave /></button>
              <button className="saveBtn"
                disabled={newText.trim() === "" || task.some((t) => t.content === newText && t.id !== todo.id)}
                onClick={() => editTodo(todo.id, newText)}><FaSave /></button>
            ) : (
              <button
                className="editBtn"
                onClick={() => {
                  setEditingId(todo.id);
                  setNewText(todo.content);
                }}
              >
                <MdEdit />
              </button>
            )}
            <button className="TickBtn" onClick={() => checkedTodo(data)}><FaCheck /></button>
            <button className="deleteBtn" onClick={()=> deleteTodo(data)} ><MdDelete /></button>
          </div>
        </li>
    )
}