import { useState, useEffect } from "react"


function App() {


  const [input, setInput] = useState("") // handle the input

  const [todo, setTodo] = useState(() => { //fetch the todo if there is already present.
    const savedTodo = localStorage.getItem("todo")
    return savedTodo ? JSON.parse(savedTodo) : [];
  })

  const [getEditId, setEditId] = useState(null)
  const [storeEdit, setStoreEdit] = useState("")

  // ---------------------------------------------------------------------------------------




  const submitHandlar = function (e) { // form submit handlar :
    e.preventDefault()
    console.log(input);

    let newTodo = {
      id: Date.now(),
      text: input,
      completed: false

    }

    setTodo((prev) => [...prev, newTodo])
    setInput("");

  }


  const deleteTodo = (id) => {   // Delete form list :
    setTodo((prev) => prev.filter((item) => item.id !== id))

  }

  // const [getEditId,setEditId] = useState(null)

  // const editTodo = (id) => {   // editing todo
  //   // first aspect what is comming from client
  //   // store those in container
  //   // if valid input came update todo array
  //   const newText = prompt("Enter updated task");

  //   if (!newText?.trim()) return;

  //   setTodo((prev) =>
  //     prev.map((item) =>
  //       item.id === id ? { ...item, text: newText } : item
  //     )
  //   );
  // };

  // Edit todo list
  const editTodo = function (id) {
    setEditId(id) // set value to editTodo
    console.log(id)

  }

  const updateValue = function (e) {
    setStoreEdit(e)
    setTodo((prev) => prev.map(item => item.id === getEditId ? { ...item, text: e } : item))
    console.log(e);
  }


  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todo))

  }, [todo])

  return (
    <>
      <div className="bg-gray-200 min-h-screen">
        <h1 className="text-center bg-blue-800 text-white p-3 text-2xl"
        >My Todo App</h1>
        <form className="mt-9" onSubmit={submitHandlar}>
          <div className="flex justify-center gap-4">
            <input
              type="text"
              className="border bg-white p-2"
              placeholder="Enter Your Task"
              required
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button
              className="bg-green-600 text-white p-2 rounded"
              type="submit"
            >
              Create
            </button>

          </div>
        </form>

        {/* Display todo list */}
        <div className="flex flex-col items-center mt-8 gap-3">
          {todo.map((item) => (
            <div
              className="flex items-center gap-4 border bg-white p-3 w-96"
              key={item.id}>
              {item.id == getEditId ? (
                <input autoFocus
                  onBlur={() => setEditId(null)}
                  className="flex-1 p-1"
                  defaultValue={item.text}
                  nChange={(e) => updateValue(e.target.value)}

                />)
                : (
                  <span
                    onClick={() => editTodo(item.id)}
                    className="flex-1"

                  >{item.text}</span>)}
              <button
                className="bg-blue-500 text-white p-2 cursor-pointer"
                onChange={(e) => updateValue(e.target.value)}
                onClick={() => editTodo(item.id)}

              >
                Edit
              </button>


              <button
                className="bg-red-500 text-white p-2"
                onClick={() => deleteTodo(item.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}


export default App
