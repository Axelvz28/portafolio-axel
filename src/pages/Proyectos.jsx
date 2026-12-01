import { Box, Typography, Container, Card, CardContent, Button } from '@mui/material';
import { NavLink } from 'react-router-dom';
import SendIcon from '@mui/icons-material/Send';
import edificioImg from '../assets/edificio1.jpg';
import planoArq from '../assets/planoarquitectonico.jpg';
import modelo3d from '../assets/modelado3d.jpg';
import planoEst from '../assets/planoestructural.jpg';

function Proyectos() {
  return (
    <Box sx={{ backgroundColor: '#0B0F19', color: 'white', minHeight: '100vh', pb: 8, width: '100%' }}>
      
      
      <Box 
        sx={{ 
          position: 'relative',
          pt: 8, pb: 8,
          backgroundImage: `linear-gradient(to right, #0B0F19 20%, rgba(11,15,25,0.8) 60%, rgba(11,15,25,0.4) 100%), url(${edificioImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, letterSpacing: 1 }}>
             <span style={{ color: '#00BFFF' }}>PROYECTOS</span>
          </Typography>
          <Typography variant="h6" sx={{ color: '#E2E8F0', mb: 6, maxWidth: '600px' }}>
            Demostrando mi Flujo de Trabajo Integral:<br/>De la Idea a la Realidad
          </Typography>

          
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
            
            
            <Box sx={{ width: { xs: '100%', md: '32%' }, border: '1px solid #1E293B', borderRadius: 2, p: 2, backgroundColor: 'rgba(17, 24, 39, 0.9)' }}>
              <Box component="img" src={planoArq} alt="CAD" sx={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: 1, mb: 2, backgroundColor: '#fff' }} />
              <Typography variant="subtitle2" sx={{ color: '#00BFFF', fontWeight: 'bold', mb: 1 }}>AutoCAD</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1, fontSize: '1rem' }}>Fase de Diseño Arquitectónico</Typography>
              <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.8rem' }}>
                Levantamiento, trazado y documentación técnica. Planos 2D, detalles y modelado.
              </Typography>
            </Box>

            
            <Box sx={{ width: { xs: '100%', md: '32%' }, border: '1px solid #1E293B', borderRadius: 2, p: 2, backgroundColor: 'rgba(17, 24, 39, 0.9)' }}>
              <Box component="img" src={modelo3d} alt="3D" sx={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: 1, mb: 2, backgroundColor: '#fff' }} />
              <Typography variant="subtitle2" sx={{ color: '#00BFFF', fontWeight: 'bold', mb: 1 }}>3D / V-Ray</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1, fontSize: '1rem' }}>Fase de Modelado 3D y Render</Typography>
              <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.8rem' }}>
                Construcción digital tridimensional y renderizado fotorrealista para presentaciones.
              </Typography>
            </Box>

            
            <Box sx={{ width: { xs: '100%', md: '32%' }, border: '1px solid #1E293B', borderRadius: 2, p: 2, backgroundColor: 'rgba(17, 24, 39, 0.9)' }}>
              <Box component="img" src={planoEst} alt="BIM" sx={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: 1, mb: 2, backgroundColor: '#fff' }} />
              <Typography variant="subtitle2" sx={{ color: '#00BFFF', fontWeight: 'bold', mb: 1 }}>Robot Structural</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1, fontSize: '1rem' }}>Fase de Ingeniería (BIM)</Typography>
              <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.8rem' }}>
                Modelado BIM Estructural y Análisis de cargas para garantizar la seguridad.
              </Typography>
            </Box>

          </Box>
        </Container>
      </Box>

      
      <Container maxWidth="lg" sx={{ mt: 8 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 6 }}>
          
         
          <Box sx={{ width: { xs: '100%', md: '48%' } }}>
            <Typography variant="h5" sx={{ color: '#00BFFF', fontWeight: 'bold', mb: 1 }}>Resultados y Entrega Final</Typography>
            <Typography variant="body2" sx={{ color: '#94A3B8', mb: 3 }}>Casos de Éxito</Typography>

            <Card sx={{ backgroundColor: '#111827', color: 'white', borderRadius: 2, border: '1px solid #1E293B' }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Residencia Moderna "Vista Bella"</Typography>
                <Box component="img" src={edificioImg} alt="Residencia" sx={{ width: '100%', borderRadius: 1, mb: 2 }} />
                <Typography variant="body2" sx={{ color: '#94A3B8', mb: 2 }}>
                  Integración completa: Planos CAD + Modelo 3D + Planos Estructurales. Coordinación exitosa.
                </Typography>
              </CardContent>
            </Card>
          </Box>

          
          <Box sx={{ width: { xs: '100%', md: '48%' } }}>
            <Typography variant="h5" sx={{ color: '#00BFFF', fontWeight: 'bold', mb: 4, textAlign: 'left' }}>
              Herramientas Clave
            </Typography>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, borderBottom: '1px solid #1E293B', pb: 1.5 }}>
                <Box sx={{ width: 32, height: 32, backgroundColor: '#E51020', borderRadius: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '1rem', color: 'white', flexShrink: 0 }}>A</Box>
                <Box>
                  <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.75rem', textAlign: 'left', mb: 0.5 }}>Diseño CAD</Typography>
                  <Typography variant="body1" sx={{ color: 'white', fontWeight: 'bold', textAlign: 'left' }}>AutoCAD 2D/3D</Typography>
                </Box>
              </Box>

             
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, borderBottom: '1px solid #1E293B', pb: 1.5 }}>
                <Box sx={{ width: 32, height: 32, backgroundColor: '#00BFFF', borderRadius: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '0.85rem', color: '#000', flexShrink: 0 }}>3D</Box>
                <Box>
                  <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.75rem', textAlign: 'left', mb: 0.5 }}>Modelado 3D</Typography>
                  <Typography variant="body1" sx={{ color: 'white', fontWeight: 'bold', textAlign: 'left' }}>3ds Max</Typography>
                </Box>
              </Box>

              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, borderBottom: '1px solid #1E293B', pb: 1.5 }}>
                <Box sx={{ width: 32, height: 32, backgroundColor: '#1E293B', border: '1px solid #00BFFF', borderRadius: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '1rem', color: '#00BFFF', flexShrink: 0 }}>V</Box>
                <Box>
                  <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.75rem', textAlign: 'left', mb: 0.5 }}>Renderizado</Typography>
                  <Typography variant="body1" sx={{ color: 'white', fontWeight: 'bold', textAlign: 'left' }}>V-Ray</Typography>
                </Box>
              </Box>

             
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, borderBottom: '1px solid #1E293B', pb: 1.5 }}>
                <Box sx={{ width: 32, height: 32, backgroundColor: '#475569', borderRadius: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '1rem', color: 'white', flexShrink: 0 }}>R</Box>
                <Box>
                  <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.75rem', textAlign: 'left', mb: 0.5 }}>Ingeniería</Typography>
                  <Typography variant="body1" sx={{ color: 'white', fontWeight: 'bold', textAlign: 'left' }}>Robot Structural</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ width: 32, height: 32, display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                  <Typography sx={{ color: '#00BFFF', fontSize: '2rem', lineHeight: 1 }}>⚛</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.75rem', textAlign: 'left', mb: 0.5 }}>Desarrollo Web</Typography>
                  <Typography variant="body1" sx={{ color: 'white', fontWeight: 'bold', textAlign: 'left' }}>React, HTML, CSS</Typography>
                </Box>
              </Box>

            </Box>
          </Box>

        </Box>
      </Container>

      <Container maxWidth="lg" sx={{ mt: 8 }}>
        <Box sx={{ backgroundColor: '#1E293B', borderRadius: 3, p: 4, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'space-between', border: '1px solid #334155' }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'white', mb: 1 }}>¿Tienes un proyecto complejo?</Typography>
            <Typography variant="body2" sx={{ color: '#94A3B8' }}>Hablemos y encontremos la mejor solución.</Typography>
          </Box>
          <Button variant="contained" component={NavLink} to="/contacto" endIcon={<SendIcon />} sx={{ mt: { xs: 3, md: 0 }, backgroundColor: '#00BFFF', color: '#000', fontWeight: 'bold', borderRadius: 5, textTransform: 'none', px: 4, py: 1.5 }}>
            Contactar ahora
          </Button>
        </Box>
      </Container>

    </Box>
  );
}

export default Proyectos;