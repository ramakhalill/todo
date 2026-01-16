import { useState } from "react";
import "./App.css";

function Todo() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const [list, setList] = useState(() => {
    let saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [editIndex, setEditIndex] = useState(null);


  function saveToLocalStorage(newList) {
    localStorage.setItem("todos", JSON.stringify(newList));
  }

  function saveTask() {
    if (title === "") return;

    if (editIndex === null) {
      let newTask = {
        title: title,
        desc: desc,
        done: false,
      };

      let newList = [...list, newTask];
      setList(newList);
      localStorage.setItem("todos", JSON.stringify(newList));
    } else {

      let newList = [];

      for (let i = 0; i < list.length; i++) {
        if (i === editIndex) {
          newList.push({
            title: title,
            desc: desc,
            done: list[i].done,
          });
        } else {
          newList.push(list[i]);
        }
      }

      setList(newList);
      localStorage.setItem("todos", JSON.stringify(newList));
      setEditIndex(null);
    }

    setTitle("");
    setDesc("");
  }


  function deleteTask(index) {
    let newList = [];

    for (let i = 0; i < list.length; i++) {
      if (i !== index) {
        newList.push(list[i]);
      }
    }

    setList(newList);
    saveToLocalStorage(newList);
  }

  function toggleDone(index) {
    let newList = [];

    for (let i = 0; i < list.length; i++) {
      if (i === index) {
        newList.push({
          title: list[i].title,
          desc: list[i].desc,
          done: !list[i].done,
        });
      } else {
        newList.push(list[i]);
      }
    }

    setList(newList);
    saveToLocalStorage(newList);
  }

  return (
    <div className="todo">
      <h1><center>Todo List</center></h1>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <button className="add-btn" onClick={saveTask}>
        {editIndex === null ? "Add" : "Save"}
      </button>


      <ul>
        {list.map((item, index) => (
          <li key={index}>
            <h4 className={item.done ? "done" : ""}>{item.title}</h4>
            <p className={item.done ? "done" : ""}>{item.desc}</p>

            <div className="actions">
              <button
                className="toggle"
                onClick={() => toggleDone(index)}
              >
                Done
              </button>

              <button
                onClick={() => {
                  setTitle(item.title);
                  setDesc(item.desc);
                  setEditIndex(index);
                }}
              >
                Edit
              </button>


              <button
                className="delete"
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div>
        <h3>Completed List</h3>
        <ul>
          {list.map((item, index) => {
            if (item.done === true) {
              return <li key={index}><h4 className={item.done ? "done" : ""}>{item.title}</h4>
                <p className={item.done ? "done" : ""}>{item.desc}</p>
              </li>;
            }
            return null;
          })}
        </ul>
      </div>

      <div>
        <h3>Incomplete</h3>
        <ul>
          {list.map((item, index) => {
            if (item.done === false) {
              return <li key={index}><h4 className={item.done ? "done" : ""}>{item.title}</h4>
                <p className={item.done ? "done" : ""}>{item.desc}</p>
              </li>;
            }
            return null;
          })}
        </ul>
      </div>

    </div>
  );
}

export default Todo;
