import React, { useState } from "react";

export default function Home() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  const addItem = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setItems((prev) => [...prev, { id: crypto.randomUUID(), text, done: false }]);
    setText("");
  };

  const toggleDone = (id) =>
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it))
    );

  const removeItem = (id) =>
    setItems((prev) => prev.filter((it) => it.id !== id));

  return (
    <div className="page">
      <h1>TODO</h1>
      <form onSubmit={addItem} className="todo-form">
        <input
          placeholder="Що потрібно зробити?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Додати</button>
      </form>

      <ul className="todo-list">
        {items.map((it) => (
          <li key={it.id} className={it.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={it.done}
                onChange={() => toggleDone(it.id)}
              />
              <span>{it.text}</span>
            </label>
            <button onClick={() => removeItem(it.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
