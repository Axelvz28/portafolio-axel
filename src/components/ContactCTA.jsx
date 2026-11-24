import { Box, Typography, Container, Button, Grid } from '@mui/material';
import { Send } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import edificioFondo from '../assets/edificio1.jpg'; 

function ContactCTA() {
  return (
    <Box sx={{ backgroundColor: '#0B0F19', py: 6 }}>
      <Container maxWidth="lg">
        <Box 
          sx={{ 
            position: 'relative',
            backgroundColor: '#1E293B', 
            borderRadius: 3, 
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            p: { xs: 4, md: 6 },
            border: '1px solid #334155'
          }}
        >
          
          <Box 
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '40%',
              height: '100%',
              backgroundImage: `linear-gradient(to right, rgba(30,41,59,0.8), #1E293B), url(${edificioFondo})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.5,
              zIndex: 0
            }}
          />

          <Box sx={{ position: 'relative', zIndex: 1, maxWidth: '600px' }}>
            <Typography variant="h4" sx={{ color: 'white', fontWeight: 'bold', mb: 1 }}>
              ¿Tienes un <span style={{ color: '#00BFFF' }}>proyecto</span> en mente?
            </Typography>
            <Typography variant="body1" sx={{ color: '#94A3B8' }}>
              Hablemos sobre tus ideas y veamos cómo hacerlas realidad.
            </Typography>
          </Box>

          <Box sx={{ position: 'relative', zIndex: 1, mt: { xs: 3, md: 0 } }}>
            <Button 
              variant="contained" 
              component={NavLink}
              to="/contacto"
              endIcon={<Send />}
              sx={{ 
                backgroundColor: '#FF8C00', 
                color: 'white', 
                fontWeight: 'bold', 
                borderRadius: 5, 
                textTransform: 'none', 
                px: 4, 
                py: 1.5,
                '&:hover': { backgroundColor: '#E67E00' }
              }}
            >
              Contáctame
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default ContactCTA;