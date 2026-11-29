import { Box, Typography, Container, Grid, Link, IconButton } from '@mui/material';
import { LinkedIn, GitHub, YouTube, X, Home, Folder, Settings, Email } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.jpg'; 

function Footer() {
  return (
    <Box sx={{ backgroundColor: '#05080F', color: 'white', pt: 8, pb: 4 }}>
      <Container maxWidth="lg">
        
        
        <Grid container spacing={0} sx={{ mb: 6 }}>
          
          
          <Grid item xs={12} md={3} sx={{ borderRight: { md: '1px solid #1E293B' }, pr: { md: 4 }, mb: { xs: 4, md: 0 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <img src={logo} alt="AXPEX Logo" style={{ height: '45px', marginRight: '10px' }} />
              <Typography variant="h5" sx={{ fontWeight: 'bold', letterSpacing: 1 }}>AXPEX</Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.9rem' }}>
              Diseño. Construye. Desarrolla.
            </Typography>
          </Grid>

          
          <Grid item xs={12} md={3} sx={{ borderRight: { md: '1px solid #1E293B' }, px: { md: 4 }, mb: { xs: 4, md: 0 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Link component={NavLink} to="/" color="inherit" underline="none" sx={{ color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.9rem', '&:hover': { color: '#00BFFF' } }}>
                <Home sx={{ fontSize: 18 }} /> Inicio
              </Link>
              <Link component={NavLink} to="/proyectos" color="inherit" underline="none" sx={{ color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.9rem', '&:hover': { color: '#00BFFF' } }}>
                <Folder sx={{ fontSize: 18 }} /> Proyectos
              </Link>
              <Link component={NavLink} to="/habilidades" color="inherit" underline="none" sx={{ color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.9rem', '&:hover': { color: '#00BFFF' } }}>
                <Settings sx={{ fontSize: 18 }} /> Habilidades
              </Link>
              <Link component={NavLink} to="/contacto" color="inherit" underline="none" sx={{ color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.9rem', '&:hover': { color: '#00BFFF' } }}>
                <Email sx={{ fontSize: 18 }} /> Contacto
              </Link>
            </Box>
          </Grid>

          
          <Grid item xs={12} md={3} sx={{ borderRight: { md: '1px solid #1E293B' }, px: { md: 4 }, mb: { xs: 4, md: 0 }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <IconButton size="small" sx={{ color: '#94A3B8', '&:hover': { color: '#00BFFF' } }}><LinkedIn fontSize="medium" /></IconButton>
              <IconButton size="small" sx={{ color: '#94A3B8', '&:hover': { color: '#00BFFF' } }}><GitHub fontSize="medium" /></IconButton>
              <IconButton size="small" sx={{ color: '#94A3B8', '&:hover': { color: '#00BFFF' } }}><YouTube fontSize="medium" /></IconButton>
              <IconButton size="small" sx={{ color: '#94A3B8', '&:hover': { color: '#00BFFF' } }}><X fontSize="medium" /></IconButton>
            </Box>
          </Grid>

          
          <Grid item xs={12} md={3} sx={{ pl: { md: 4 }, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#E2E8F0', fontStyle: 'italic', textAlign: 'center', lineHeight: 1.6 }}>
              Construyendo soluciones<br/>desde el diseño hasta el código.
            </Typography>
            <Box sx={{ width: '60px', height: '2px', backgroundColor: '#00BFFF', transform: 'rotate(-5deg)', mt: 1, ml: 4 }} />
          </Grid>

        </Grid>

        
        <Box sx={{ borderTop: '1px solid #1E293B', pt: 3, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="body2" sx={{ color: '#64748B', fontSize: '0.8rem' }}>
            © 2026 AXPEX. Todos los derechos reservados.
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748B', fontSize: '0.8rem' }}>
            Hecho con 💙 y mucho café.
          </Typography>
        </Box>

      </Container>
    </Box>
  );
}

export default Footer;