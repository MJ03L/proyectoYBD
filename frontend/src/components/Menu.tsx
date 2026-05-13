import { useEffect, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Box,
  Tooltip
} from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { authActions } from '../store/authSlice';

export default function Menu() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const userData = useSelector((state: RootState) => state.authenticator);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Protección de rutas - como dice el PDF
  useEffect(() => {
    if (!userData.isAutenticated) {
      navigate("/");
    }
  }, [userData.isAutenticated, navigate]);

  const cerrarSesion = () => {
    dispatch(authActions.logout());
    navigate("/");
    setMenuAbierto(false);
  };

  const manejarCerrarMenu = () => {
    setMenuAbierto(false);
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Tooltip title="Abrir menú" placement="bottom" arrow>
            <IconButton
              edge="start"
              color="inherit"
              onClick={() => setMenuAbierto(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          </Tooltip>
          
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Sistema de Gestión
          </Typography>
          
          <Typography variant="body1">
            {userData.userName} ({userData.userRol})
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={menuAbierto}
        onClose={manejarCerrarMenu}
      >
        <Box 
          sx={{ width: 250, padding: 2 }}
          onClick={manejarCerrarMenu}
          onKeyDown={manejarCerrarMenu}
        >
          <Typography variant="h6" gutterBottom>
            Menú
          </Typography>
          
          <List>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/home")}>
                <ListItemText primary="Inicio" />
              </ListItemButton>
            </ListItem>
            
            <ListItem disablePadding>
              <ListItemButton onClick={cerrarSesion}>
                <ListItemText primary="Cerrar Sesión" />
              </ListItemButton>
            </ListItem>
            
            <ListItem disablePadding>
              <Link to={'/Bautista_Diaz_Yoel_José_UT2A4.pdf'} target='_blank' style={{ textDecoration: 'none', color: 'inherit', width: '100%' }}>
                <ListItemButton>
                  <ListItemText primary="Ayuda" />
                </ListItemButton>
              </Link>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
}
