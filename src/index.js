import React from "react";
import ReactDOM from "react-dom/client";
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'
import "./index.css";
import ShowList from "./components/Pages/ShowList";
import Update from "./components/Pages/Update";
import Detail from "./components/Pages/Detail";

const myComponent = <ShowList />;

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/list" />} />
        
        <Route path="/list" element={<ShowList />} />
        
        <Route path="/detail/:id" element={<Detail />} />
        
        <Route path="/update" element={<Update />} />
      </Routes>
    </BrowserRouter>
);
