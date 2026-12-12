import { useState } from 'react';
import { AppBar, Toolbar, Button, Box, IconButton, Drawer, List, ListItem, ListItemText, useMediaQuery, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.jpg';

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false); 
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md')); 

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = [
    { label: 'Inicio', path: '/' },
    { label: 'Proyectos', path: '/proyectos' },
    { label: 'Habilidades', path: '/habilidades' },
    { label: 'Contacto', path: '/contacto' },
  ];

  
  const drawer = (
    <Box sx={{ backgroundColor: '#0B0F19', height: '100%', color: 'white', pt: 4 }} onClick={handleDrawerToggle}>
      <List>
        {navItems.map((item) => (
          <ListItem button key={item.label} component={NavLink} to={item.path}>
            <ListItemText primary={item.label} sx={{ textAlign: 'center' }} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <AppBar position="static" sx={{ backgroundColor: '#0B0F19', boxShadow: 'none', borderBottom: '1px solid #1E293B' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <img src={logo} alt="AXPEX Logo" style={{ height: '40px' }} />
        </Box>
        
        
        {!isMobile && (
          <Box sx={{ display: 'flex', gap: 2 }}>
            {navItems.map((item) => (
              <Button key={item.label} color="inherit" component={NavLink} to={item.path} sx={{ '&.active': { color: '#00BFFF' } }}>{item.label}</Button>
            ))}
          </Box>
        )}

        
        {!isMobile && (
          <Button variant="outlined" sx={{ borderColor: '#00BFFF', color: '#00BFFF', borderRadius: 5, textTransform: 'none' }}>
            Descargar CV
          </Button>
        )}

        
        {isMobile && (
          <IconButton color="inherit" edge="start" onClick={handleDrawerToggle}>
            <MenuIcon />
          </IconButton>
        )}

      </Toolbar>

      
      <Drawer anchor="right" open={mobileOpen} onClose={handleDrawerToggle}>
        {drawer}
      </Drawer>
    </AppBar>
  );
}

export default Navbar;