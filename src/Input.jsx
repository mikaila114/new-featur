import { useEffect, useState } from "react";
import dayjs, { Dayjs } from "dayjs";

export function Input() {
  const [text, setText] = useState("");
  const [todo, setTodo] = useState([]);
  const [date, setDate] = useState(dayjs().format('dddd, DD MMMM YYYY HH: mm'))

 
  console.log(date)

  // Load daga localStorage
  useEffect(() => {
    const saved = localStorage.getItem("todo");
    if (saved) {
      setTodo(JSON.parse(saved));
    }
  }, []);

  // Save zuwa localStorage
  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todo));
  }, [todo]);

  // Add todo
  function addTodo() {
    if (text.trim() === "") return;
    setTodo([...todo, text]);
    setText("");
  }

  // Remove todo
  function removeLinks(indexToRemove) {
    const newTodo = todo.filter((item, index) => index !== indexToRemove);
    setTodo(newTodo);
  }

  return (
    <div className="main-container">
      <div className="second-container">

        <div className="input-and-button">
          <input
            className="textInput"
            value={text}
            type="text"
            placeholder="Write..."
            onChange={(e) => setText(e.target.value)}
          />
          <button className="add-todo" onClick={addTodo}>
            Add
          </button>
        </div>

        <ul className="list">
          {todo.map((item, index) => (
           
            <li key={index}>
             <a className="name-link">
              {item}{" "}
              <a className="remove-links"
                href="#"
                onClick={(e) => {
                  e.preventDefault(); // hana reload
                  removeLinks(index);
                }}
              >
                remove
              </a>
                </a>

                <p className="date">{date}</p>
            </li>
          
          ))}
        </ul>

      </div>
    </div>
  );
}















