import { Box, Typography, Container } from '@mui/material';
import { DesignServices, ViewInAr, Code } from '@mui/icons-material';
import edificio2Img from '../assets/edificio2.jpg'; 

function AboutSection() {
  return (
    <Box sx={{ backgroundColor: '#0B0F19', color: 'white', py: 10 }}>
      <Container maxWidth="lg">
        
        
        <Box 
          sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', md: 'row' }, // En celular se apila, en compu se pone lado a lado
            alignItems: 'center', 
            gap: 6 
          }}
        >
          
          
          <Box sx={{ flex: 1, width: '100%' }}>
            <Box 
              component="img" 
              src={edificio2Img} 
              alt="Plano de edificio" 
              sx={{ 
                width: '100%', 
                borderRadius: 2, 
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)' 
              }} 
            />
          </Box>

          
          <Box sx={{ flex: 1, width: '100%', textAlign: 'left' }}>
            <Typography variant="h3" sx={{ color: 'white', fontWeight: 'bold', mb: 3 }}>
              Sobre <span style={{ color: '#00BFFF' }}>mí</span>
            </Typography>
            
            <Typography variant="body1" sx={{ color: '#94A3B8', mb: 5, lineHeight: 1.8, fontSize: '1.05rem' }}>
              Soy un proyectista CAD con experiencia en diseño arquitectónico y modelado 3D, actualmente en proceso de aprendizaje en programación, especialmente en React. Me apasiona transformar ideas en proyectos funcionales, estéticos y eficientes.
            </Typography>

            
            <Box sx={{ display: 'flex', gap: 5, justifyContent: 'flex-start' }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <DesignServices sx={{ fontSize: 40, color: '#00BFFF', mb: 1 }} />
                <Typography variant="body2" sx={{ textAlign: 'center', color: '#E2E8F0', lineHeight: 1.2 }}>
                  Diseño<br/>CAD
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <ViewInAr sx={{ fontSize: 40, color: '#00BFFF', mb: 1 }} />
                <Typography variant="body2" sx={{ textAlign: 'center', color: '#E2E8F0', lineHeight: 1.2 }}>
                  Modelado<br/>3D
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Code sx={{ fontSize: 40, color: '#00BFFF', mb: 1 }} />
                <Typography variant="body2" sx={{ textAlign: 'center', color: '#E2E8F0', lineHeight: 1.2 }}>
                  Desarrollo<br/>Web
                </Typography>
              </Box>
            </Box>
          </Box>

        </Box>
      </Container>
    </Box>
  );
}

export default AboutSection;