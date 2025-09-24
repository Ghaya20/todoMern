import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const Todo = () => {
  const { register, handleSubmit } = useForm();
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [edit, setEdit] = useState(-1);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const apiUrl = "http://localhost:3000";

  //after form is submitted this is called - data stored in todos list
  const onSub = (data) => {
    setError("");
    //title and description are obtained from register using watch
    const { title, description } = data;
    //check if the i/p are empty
    if (title.trim() != "" && description.trim() != "") {
      //goto add method and add the data
      fetch(apiUrl + "/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      })
        .then((res) => {
          if (res.ok) {
            setTodos([...todos, { title, description }]);
            setMsg("Item added successfully");
            setTimeout(() => {
              setMsg("");
            }, 3000);
          } else {
            setError("Unable to add item");
          }
        })
        .catch(() => {
          setError("Unable to add item");
        });
    } else {
      setError("title or desc is empty");
    }
  };

  //the below getItem shud be called one the page renders - only once
  useEffect(() => {
    getItem();
  }, []);

  const getItem = () => {
    fetch(apiUrl + "/getAll")
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        //setting the obtained data in setTodos
        setTodos(res);
      });
  };

  const onUpdate = () => {
    if (editTitle.trim() != "" && editDesc.trim() != "") {
      //goto add method and add the data
      fetch(apiUrl + "/update/" + edit, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: editTitle, description: editDesc }),
      })
        .then((res) => {
          if (res.ok) {
            const updateTodos = todos.map((items) => {
              if (items._id == edit) {
                items.title = editTitle;
                items.description = editDesc;
              }
              return items;
            });
            setTodos(updateTodos);
            setMsg("Item updated successfully");
            setTimeout(() => {
              setMsg("");
            }, 3000);
            setEdit(-1);
          } else {
            setError("Unable to update item");
          }
        })
        .catch(() => {
          setError("Unable to update item");
        });
    } else {
      setError("title or desc is empty");
    }
  };

  const onEdit = (items) => {
    setEdit(items._id);
    setEditTitle(items.title);
    setEditDesc(items.description);
  };

  const handleCancel = () => {
    setEdit(-1);
  };

  const handleDelete = (id) =>{
    if(window.confirm('Are you sure U wanna delete')){
      fetch(apiUrl+ "/delete/"+ id, {
        method: "DELETE",
      })
      .then((res)=>{
          if(res.ok){
            const updatedTodos = todos.filter((items)=> items._id != id)
            setTodos(updatedTodos);
            setMsg("Successfully Deleted");
          }
      })
    }
  }

  return (
    <div className="2xl:container">
      <div className="w-[95%] mx-auto ">
        <div className="text-white bg-blue-600 h-[100px] text-2xl font-bold text-center flex flex-col justify-center">
          <h1>ToDo Project MERN Stack</h1>
        </div>
        <div>
          <h3>Add Item</h3>
          {msg && <p className="text-emerald-600">{msg} </p>}
          <form onSubmit={handleSubmit(onSub)}>
            <input
              {...register("title")}
              placeholder="Title"
              className="border border-amber-700 w-[500px] mr-3"
            />
            <input
              {...register("description")}
              placeholder="Description"
              className="border border-amber-700 w-[500px] mr-3"
            />
            <button
              className="bg-black px-4 py-2 text-white w-24 "
              type="submit"
            >
              Submit
            </button>
          </form>
          {error && <p className="text-red-600">{error} </p>}
        </div>

        <div>
          <h3> Tasks </h3>
          <ul className="">
            {todos.map((items) => {
              return (
                <>
                  <li className="flex justify-between items-center bg-cyan-500 rounded-lg w-[20%]mx-auto px-3 py-1 my-3">
                    {edit == -1 || edit != items._id ? (
                      <>
                        <div className="flex flex-col">
                          <span className="font-bold">{items.title} </span>
                          <span>{items.description} </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex flex-col">
                          <input
                            onChange={(e) => setEditTitle(e.target.value)}
                            value={editTitle}
                            className="border border-amber-700 w-[450px] mr-3 my-1.5"
                          />
                          <input
                            onChange={(e) => setEditDesc(e.target.value)}
                            value={editDesc}
                            className="border border-amber-700 w-[450px] mr-3"
                          />
                        </div>
                      </>
                    )}

                    <div>
                      {edit == -1 ? (
                        <>
                          <button
                            className="rounded-md bg-amber-400 py-2 px-5 m-1.5"
                            onClick={() => onEdit(items)}
                          >
                            Edit
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="rounded-md bg-amber-400 py-2 px-5 m-1.5"
                            onClick={() => onUpdate()}
                          >
                            Update
                          </button>
                        </>
                      )}
                      {edit == -1 ? (
                        <button className="rounded-md ring-black bg-red-600 py-2 px-4 text-white"
                        onClick={()=>handleDelete(items._id)}>
                          Delete
                        </button>
                      ) : (
                        <button
                          className="rounded-md ring-black bg-red-600 py-2 px-4 text-white"
                          onClick={() => handleCancel()}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </li>
                </>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Todo;
