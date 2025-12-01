import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  IconButton,
  Checkbox,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  // ローカルストレージ読込
  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  // ローカルストレージ保存
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos([...todos, { text: input, completed: false }]);
    setInput("");
  };

  const toggleTodo = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  // DND 並び替え処理
  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(todos);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setTodos(items);
  };

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "2rem" }}>
      <h1 style={{ textAlign: "center", fontSize: "2rem" }}>Todo App</h1>

      {/* 入力フォーム */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <TextField
          fullWidth
          label="やることを入力"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Button variant="contained" onClick={addTodo} sx={{ minWidth: "80px" }}>
          追加
        </Button>
      </div>

      {/* ドラッグ&ドロップ */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="todos">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps}>
              {todos.map((todo, index) => (
                <Draggable
                  key={index}
                  draggableId={`todo-${index}`}
                  index={index}
                >
                  {(provided) => (
                    <Card
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      sx={{
                        marginBottom: "15px",
                        boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
                        borderRadius: "10px",
                      }}
                    >
                      <CardContent
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        {/* チェックボックス */}
                        <div style={{ display: "flex", alignItems: "center" }}>
                          <Checkbox
                            checked={todo.completed}
                            onChange={() => toggleTodo(index)}
                          />

                          <Typography
                            variant="body1"
                            sx={{
                              textDecoration: todo.completed
                                ? "line-through"
                                : "none",
                              opacity: todo.completed ? 0.5 : 1,
                            }}
                          >
                            {todo.text}
                          </Typography>
                        </div>

                        {/* 削除ボタン */}
                        <IconButton color="error" onClick={() => deleteTodo(index)}>
                          <DeleteIcon />
                        </IconButton>
                      </CardContent>
                    </Card>
                  )}
                </Draggable>
              ))}

              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default App;
