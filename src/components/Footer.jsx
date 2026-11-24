import { Box, Typography, Container, Grid, Link } from '@mui/material';
import { LinkedIn, GitHub, YouTube, X } from '@mui/icons-material'; 
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.jpg';

function Footer() {
  return (
    <Box sx={{ backgroundColor: '#0B0F19', color: 'white', pt: 8, pb: 4, borderTop: '1px solid #1E293B' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          
          
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <img src={logo} alt="AXPEX Logo" style={{ height: '40px', marginRight: '10px' }} />
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>AXPEX</Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#94A3B8' }}>
              Diseño. Construye. Desarrolla.
            </Typography>
          </Grid>

          
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Navegación</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link component={NavLink} to="/" color="inherit" underline="hover" sx={{ color: '#94A3B8' }}>Inicio</Link>
              <Link component={NavLink} to="/proyectos" color="inherit" underline="hover" sx={{ color: '#94A3B8' }}>Proyectos</Link>
              <Link component={NavLink} to="/habilidades" color="inherit" underline="hover" sx={{ color: '#94A3B8' }}>Habilidades</Link>
              <Link component={NavLink} to="/contacto" color="inherit" underline="hover" sx={{ color: '#94A3B8' }}>Contacto</Link>
            </Box>
          </Grid>

          
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Conecta conmigo</Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <LinkedIn sx={{ cursor: 'pointer', '&:hover': { color: '#00BFFF' } }} />
              <GitHub sx={{ cursor: 'pointer', '&:hover': { color: '#00BFFF' } }} />
              <YouTube sx={{ cursor: 'pointer', '&:hover': { color: '#00BFFF' } }} />
              <X sx={{ cursor: 'pointer', '&:hover': { color: '#00BFFF' } }} />
            </Box>
            <Typography variant="body2" sx={{ color: '#94A3B8', mt: 3, fontStyle: 'italic' }}>
              "Construyendo soluciones desde el diseño hasta el código."
            </Typography>
          </Grid>

        </Grid>

        
        <Box sx={{ borderTop: '1px solid #1E293B', mt: 6, pt: 3, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <Typography variant="body2" sx={{ color: '#64748B' }}>
            © 2026 AXPEX. Todos los derechos reservados.
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>
            Hecho con 💙 y mucho café.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;