import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./App.css"; // تأكدي إن اسم الملف والمسار صحيحان

createRoot(document.getElementById("root")).render(<App />);
