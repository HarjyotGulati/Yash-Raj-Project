import React from "react";
import { Routes, Route, Navigate } from "react-router";
import HomePage from "./pages/HomePage.jsx";
import CreatePage from "./pages/CreatePage.jsx";
import NoteDetailPage from "./pages/NoteDetailPage.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";

const App = () => {
  const token = localStorage.getItem("jwt");
  return (
    <div data-theme="forest">
      <Routes>
        {/* Normal Routes */}
        <Route path="/" element={token?<HomePage />:<Navigate to="/signin"/>} />
        <Route path="/create" element={token?<CreatePage/>:<Navigate to="signin"/>} />
        <Route path="/note/:id" element={token?<NoteDetailPage />:<Navigate to="signin"/>} />

        {/* Authentication Routes */}
        <Route path="/signin" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/signin" replace />} />
      </Routes>
    </div>
  );
};

export default App;
