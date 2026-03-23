import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayoutFutebol from "../layout/MainLayoutFutebol.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";
import Home from "../pages/Home.jsx";
import TestConnection from "../pages/TestConnection.jsx";
import Login from "../pages/auth/Login.jsx";
import Cadastro from "../pages/auth/Cadastro.jsx";
import RecuperarSenha from "../pages/auth/RecuperarSenha.jsx";
import Perfil from "../pages/auth/Perfil.jsx";

function AppRoutesFutebol() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/recuperar-senha" element={<RecuperarSenha />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayoutFutebol />
          </ProtectedRoute>
        }
      >
        <Route index element={<Home />} />
        <Route path="perfil" element={<Perfil />} />
        <Route path="test" element={<TestConnection />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default AppRoutesFutebol;
