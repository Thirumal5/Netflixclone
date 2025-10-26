import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import UseRef from "./user";


const root= createRoot(document.getElementById('root'))
root.render(<UseRef/>)