import { Container, Typography, Button, Tooltip } from "@mui/material";
import { useRouteError, useNavigate } from "react-router-dom";

export default function ErrorPage() {
  const error: unknown = useRouteError();
  const navigate = useNavigate();

  return (
    <Container sx={{ textAlign: "center", mt: 4 }}>
      <Typography variant="h4" color="error">
        ¡Ups! Algo salió mal…
      </Typography>
      <Typography>{(error as { statusText?: string; message?: string })?.statusText || (error as { statusText?: string; message?: string })?.message}</Typography>
      <Tooltip title="Volver al inicio" placement="top" arrow>
        <Button variant="contained" color="primary" onClick={() => navigate("/")}>
          Volver al Login
        </Button>
      </Tooltip>
    </Container>
  );
}
