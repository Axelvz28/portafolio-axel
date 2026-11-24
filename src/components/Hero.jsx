import { Box, Typography, Button, Container } from '@mui/material';
import { NavLink } from 'react-router-dom';
import FolderIcon from '@mui/icons-material/Folder';
import CodeIcon from '@mui/icons-material/Code';
import edificioImg from '../assets/edificio1.jpg'; 

function Hero() {
  return (
    <Box 
      sx={{ 
        position: 'relative',
        backgroundColor: '#0B0F19', 
        color: 'white', 
        height: '85vh', 
        display: 'flex', 
        alignItems: 'center',
        
        backgroundImage: `linear-gradient(to right, #05080F 0%, rgba(5,8,15,0.9) 40%, rgba(5,8,15,0.2) 80%), url(${edificioImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center right',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, mt: 8 }}>
        <Box sx={{ maxWidth: '550px' }}>
          <Typography variant="h1" component="h1" sx={{ fontWeight: 'bold', mb: 1, fontSize: { xs: '3.5rem', md: '5rem' }, letterSpacing: '-1px' }}>
            AXEL <span style={{ color: '#00BFFF' }}>LUGO</span>
          </Typography>
          
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', fontSize: '1.2rem' }}>
            Proyectista CAD y Desarrollador Web
          </Typography>
          
          
          <Box sx={{ borderLeft: '3px solid #00BFFF', pl: 2, mb: 4 }}>
            <Typography variant="body1" sx={{ color: '#A0AAB2', fontSize: '1.1rem', lineHeight: 1.5 }}>
              Planos, modelos y código para convertir ideas en realidad.
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            
            <Button 
              variant="contained" 
              component={NavLink} 
              to="/proyectos"
              startIcon={<FolderIcon />}
              sx={{ 
                backgroundColor: '#00BFFF', 
                color: '#05080F', 
                fontWeight: 'bold', 
                borderRadius: 5, 
                textTransform: 'none', 
                px: 3, 
                py: 1 
              }}
            >
              Ver Proyectos →
            </Button>

            
            <Button 
              variant="outlined" 
              component={NavLink} 
              to="/habilidades"
              startIcon={<CodeIcon />}
              sx={{ 
                borderColor: '#334155', 
                color: 'white', 
                borderRadius: 5, 
                textTransform: 'none', 
                px: 3, 
                py: 1,
                border: '1px solid #334155',
                '&:hover': { borderColor: '#00BFFF', color: '#00BFFF' }
              }}
            >
              Conocer mis habilidades
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Hero;