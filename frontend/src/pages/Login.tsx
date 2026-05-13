import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Alert,
  Box,
  Tooltip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authActions } from "../store/authSlice";

// Credenciales de usuario hardcodeadas para el login
// En una aplicación real, estas vendrían de una base de datos
const bduser = "yoel";
const bdpasswd = "1234";

// Componente de Login que maneja la autenticación del usuario
export default function Login() {
  // Nombre de usuario
  const [user, setUser] = useState("");
  // Contraseña
  const [passwd, setPasswd] = useState("");
  // Resultado del Login
  const [loginStatus, setLoginStatus] = useState("");
  // Hook que permite navegar entre rutas
  const navigate = useNavigate();
  // Hook que despecha acciones del Redux
  const dispatch = useDispatch();

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Usuario:", user, "Contraseña:", passwd);
    
    // Valida crendenciales
    if (user === bduser && passwd === bdpasswd) {
      setLoginStatus("success");
      
      // Despecha accion del Redux
      dispatch(
        authActions.login({
          name: user,
          rol: "administrador",
        })
      );

      // Redirige a la página home
      setTimeout(() => navigate("/home"), 1000); // espera 1s y redirige
    } else {
      setLoginStatus("error");
    }
  };

  return (
    <Container sx={{ textAlign: "center", mt: 4 }}>
      <Typography variant="h3" mb={2}>
        Login
      </Typography>

      {/* Formulario de login */}
      <Box component="form" onSubmit={handleSubmit}>
        {/* Campo de entrada para el usuario */}
        <TextField
          label="Usuario"
          variant="outlined"
          fullWidth
          required
          margin="normal"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        {/* Campo de entrada para la contraseña */}
        <TextField
          label="Contraseña"
          type="password"
          variant="outlined"
          fullWidth
          required
          margin="normal"
          value={passwd}
          onChange={(e) => setPasswd(e.target.value)}
        />
        {/* Botón para enviar el formulario */}
        <Tooltip title="Acceder a la aplicación" placement="bottom" arrow>
          <Button fullWidth variant="contained" type="submit" sx={{ mt: 2 }}>
            Acceder
          </Button>
        </Tooltip>
      </Box>

      {/* Mostrar alerta de éxito si el login fue exitoso */}
      {loginStatus === "success" && (
        <Alert severity="success" sx={{ mt: 2 }}>
          Acceso autorizado. Entrando...
        </Alert>
      )}
      {/* Mostrar alerta de éxito si el login falló */}
      {loginStatus === "error" && (
        <Alert severity="error" sx={{ mt: 2 }}>
          Usuario o contraseña incorrectos.
        </Alert>
      )}
    </Container>
  );
}
