import { AppBar, Toolbar, Button, Box } from '@mui/material';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.jpg'; // 
import DownloadIcon from '@mui/icons-material/Download';

function Navbar() {
  return (
   
    <AppBar position="absolute" sx={{ backgroundColor: 'transparent', boxShadow: 'none', pt: 1 }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <img src={logo} alt="AXPEX Logo" style={{ height: '35px' }} />
        </Box>
        
        
        <Box sx={{ display: 'flex', gap: 4 }}>
          {['Inicio', 'Proyectos', 'Habilidades', 'Contacto'].map((text) => (
            <Button 
              key={text}
              color="inherit" 
              component={NavLink} 
              to={text === 'Inicio' ? '/' : `/${text.toLowerCase()}`}
              sx={{ 
                fontWeight: '500', 
                fontSize: '0.9rem',
                color: '#A0AAB2',
                borderBottom: '2px solid transparent', 
                borderRadius: 0,
                '&.active': { 
                  color: '#00BFFF',
                  borderBottom: '2px solid #00BFFF' 
                }
              }}
            >
              {text}
            </Button>
          ))}
        </Box>

        
        <Button 
          variant="outlined" 
          startIcon={<DownloadIcon />}
          sx={{ 
            borderColor: '#475569', 
            color: 'white', 
            borderRadius: 5, 
            textTransform: 'none',
            fontSize: '0.85rem',
            border: '1px solid #334155',
            '&:hover': { borderColor: '#00BFFF', color: '#00BFFF' }
          }}
        >
          Descargar CV
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;