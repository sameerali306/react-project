import React, { useState } from "react";

const data = [
  {
    id: 1,
    title: "dog",
    content:
      "Dogs are more than just pets—they’re intelligent, social animals that can bring real benefits to your daily life. Here’s some useful, practical information about the Dog that every owner (or future owner) should know.",
  },
  {
    id: 2,
    title: "cat",
    content:
      "Cats are fascinating, independent, and surprisingly affectionate companions. Here’s some useful and practical information about the Cat.",
  },
  {
    id: 3,
    title: "donkey",
    content:
      "The Donkey is a hardy, intelligent animal that has been used by humans for thousands of years—especially in farming and transportation.",
  },
  {
    id: 4,
    title: "horse",
    content:
      "The Horse is a strong, fast, and intelligent animal that humans have used for transport, farming, and sports for thousands of years.",
  },
  {
    id: 5,
    title: "lion",
    content:
      "The Lion is one of the most powerful and iconic wild animals, often called the “king of the jungle.”",
  },
];

// 🔽 Accordion Item Component
function Details({ title, content }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white overflow-hidden rounded-3xl shadow-md">

      {/* Header */}
      <div
        className="flex justify-between items-center p-6 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <div className="text-2xl font-bold capitalize">{title}</div>

        <i
          className={`fa fa-arrow-right text-2xl transition-transform duration-300 ${
            open ? "rotate-90" : ""
          }`}
        ></i>
      </div>

      {/* Content */}
      <div
        className={`px-6 pb-6 transition-all duration-300 ${
          open ? "opacity-100 max-h-96" : "opacity-0 max-h-0"
        } overflow-hidden`}
      >
        <p className="text-gray-600">{content}</p>
      </div>
    </div>
  );
}

// 🔽 Main App
function App() {
  return (
    <div className="min-h-screen flex justify-center items-center w-full bg-gradient-to-r from-indigo-500 to-sky-500 p-6">
      
      <div className="flex flex-col gap-4 w-full max-w-md">

        {/* ✅ FIXED MAP (IMPORTANT) */}
        {data.map((item) => (
          <Details key={item.id} {...item} />
        ))}

      </div>

    </div>
  );
}

export default App;