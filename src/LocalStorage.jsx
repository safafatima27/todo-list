const todoKey = "myToDoList";

export const getLocalStorage = () =>{
  const rawTodos = localStorage.getItem(todoKey);
  if(!rawTodos) return[];
  return JSON.parse(rawTodos);
}

export const setLocalStorage = (task) =>{
  return localStorage.setItem(todoKey, JSON.stringify(task))
}

