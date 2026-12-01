import { Box, Typography, Container, Grid, LinearProgress, Card, CardContent, Button, Chip } from '@mui/material';
import { Handshake, Lightbulb, Architecture, Psychology, Send, CheckCircle } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import edificioImg from '../assets/edificio1.jpg';

function Habilidades() {
  return (
    <Box sx={{ backgroundColor: '#0B0F19', color: 'white', minHeight: '100vh', pb: 0 }}>
      
      
      <Box 
        sx={{ 
          pt: 10, pb: 10, 
          backgroundImage: `linear-gradient(to bottom, rgba(11,15,25,0.85), #0B0F19), url(${edificioImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          textAlign: 'center' 
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
            Mis <span style={{ color: '#00BFFF' }}>Habilidades</span>
          </Typography>
          <Typography variant="body1" sx={{ color: '#E2E8F0', maxWidth: '700px', mx: 'auto', fontSize: '1.1rem' }}>
            Combinación de experiencia técnica en diseño CAD y desarrollo de software, respaldada por habilidades de gestión y resolución de problemas.
          </Typography>
        </Container>
      </Box>

      
      <Container maxWidth="lg" sx={{ mb: 10, mt: -4 }}>
        <Grid container spacing={4} justifyContent="center">
          
          
          <Grid item xs={12} md={5}>
            <Box sx={{ 
              backgroundColor: '#111827', p: 4, borderRadius: 3, 
              border: '1px solid #2D3748', 
              boxShadow: '0 8px 30px rgba(0, 191, 255, 0.05)',
              height: '100%',
              textAlign: 'center'
            }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
                <Box sx={{ width: 60, height: 60, backgroundColor: '#E51020', borderRadius: 2, mb: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '1.8rem' }}>A</Box>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>AutoCAD</Typography>
                <Typography variant="body2" sx={{ color: '#94A3B8' }}>Diseño y documentación técnica</Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Diseño 2D</Typography>
                  <Typography variant="body2" sx={{ color: '#00BFFF', fontWeight: 'bold' }}>90%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={90} sx={{ height: 8, borderRadius: 4, backgroundColor: '#1E293B', '& .MuiLinearProgress-bar': { backgroundColor: '#00BFFF' } }} />
              </Box>
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Modelado 3D</Typography>
                  <Typography variant="body2" sx={{ color: '#00BFFF', fontWeight: 'bold' }}>85%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={85} sx={{ height: 8, borderRadius: 4, backgroundColor: '#1E293B', '& .MuiLinearProgress-bar': { backgroundColor: '#00BFFF' } }} />
              </Box>
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Renderizado</Typography>
                  <Typography variant="body2" sx={{ color: '#00BFFF', fontWeight: 'bold' }}>75%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={75} sx={{ height: 8, borderRadius: 4, backgroundColor: '#1E293B', '& .MuiLinearProgress-bar': { backgroundColor: '#00BFFF' } }} />
              </Box>

              <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid #1E293B' }}>
                <Typography variant="body2" sx={{ color: '#94A3B8', fontStyle: 'italic' }}>
                  "Especializado en la creación de planos precisos y modelados detallados para proyectos de ingeniería y arquitectura."
                </Typography>
              </Box>
            </Box>
          </Grid>

          
          <Grid item xs={12} md={5}>
            <Box sx={{ 
              backgroundColor: '#111827', p: 4, borderRadius: 3, 
              border: '1px solid #2D3748', 
              boxShadow: '0 8px 30px rgba(255, 140, 0, 0.05)',
              height: '100%',
              textAlign: 'center'
            }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
                <Box sx={{ width: 60, height: 60, mb: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#00BFFF', fontSize: '50px' }}>⚛</Box>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>React</Typography>
                <Typography variant="body2" sx={{ color: '#94A3B8' }}>Desarrollo de interfaces web</Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">JavaScript</Typography>
                  <Typography variant="body2" sx={{ color: '#FF8C00', fontWeight: 'bold' }}>80%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={80} sx={{ height: 8, borderRadius: 4, backgroundColor: '#1E293B', '& .MuiLinearProgress-bar': { backgroundColor: '#FF8C00' } }} />
              </Box>
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">HTML / CSS</Typography>
                  <Typography variant="body2" sx={{ color: '#FF8C00', fontWeight: 'bold' }}>85%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={85} sx={{ height: 8, borderRadius: 4, backgroundColor: '#1E293B', '& .MuiLinearProgress-bar': { backgroundColor: '#FF8C00' } }} />
              </Box>
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">React</Typography>
                  <Typography variant="body2" sx={{ color: '#FF8C00', fontWeight: 'bold' }}>70%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={70} sx={{ height: 8, borderRadius: 4, backgroundColor: '#1E293B', '& .MuiLinearProgress-bar': { backgroundColor: '#FF8C00' } }} />
              </Box>

              <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid #1E293B' }}>
                <Typography variant="body2" sx={{ color: '#94A3B8', fontStyle: 'italic' }}>
                  "Enfocado en crear aplicaciones web modernas, funcionales y con una excelente experiencia de usuario."
                </Typography>
              </Box>
            </Box>
          </Grid>

        </Grid>
      </Container>

      
      <Container maxWidth="md" sx={{ mb: 10, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ color: '#00BFFF', fontWeight: 'bold', mb: 3 }}>
          Herramientas de Diseño y Gestión
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Chip icon={<CheckCircle />} label="SketchUp" sx={{ backgroundColor: '#1E293B', color: 'white', border: '1px solid #334155', '& .MuiChip-icon': { color: '#00BFFF' } }} />
          <Chip icon={<CheckCircle />} label="V-Ray" sx={{ backgroundColor: '#1E293B', color: 'white', border: '1px solid #334155', '& .MuiChip-icon': { color: '#00BFFF' } }} />
          <Chip icon={<CheckCircle />} label="3ds Max" sx={{ backgroundColor: '#1E293B', color: 'white', border: '1px solid #334155', '& .MuiChip-icon': { color: '#00BFFF' } }} />
          <Chip icon={<CheckCircle />} label="Microsoft Project" sx={{ backgroundColor: '#1E293B', color: 'white', border: '1px solid #334155', '& .MuiChip-icon': { color: '#00BFFF' } }} />
          <Chip icon={<CheckCircle />} label="Metodología BIM" sx={{ backgroundColor: '#1E293B', color: 'white', border: '1px solid #334155', '& .MuiChip-icon': { color: '#00BFFF' } }} />
          <Chip icon={<CheckCircle />} label="Git & GitHub" sx={{ backgroundColor: '#1E293B', color: 'white', border: '1px solid #334155', '& .MuiChip-icon': { color: '#00BFFF' } }} />
        </Box>
      </Container>

      
      <Container maxWidth="lg" sx={{ mb: 10 }}>
        <Typography variant="h5" sx={{ color: '#00BFFF', fontWeight: 'bold', mb: 5, textAlign: 'center' }}>
          Otras Competencias
        </Typography>
        
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 3 }}>
          
          <Box sx={{ width: { xs: '100%', sm: '45%', md: '22%' } }}>
            <Card sx={{ backgroundColor: '#111827', color: 'white', border: '1px solid #1E293B', textAlign: 'center', p: 2, height: '100%', transition: '0.3s', '&:hover': { borderColor: '#00BFFF' } }}>
              <CardContent>
                <Handshake sx={{ fontSize: 45, color: '#00BFFF', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1rem', mb: 1 }}>Trabajo en Equipo</Typography>
                <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.85rem' }}>Colaboración efectiva con equipos multidisciplinarios.</Typography>
              </CardContent>
            </Card>
          </Box>

          <Box sx={{ width: { xs: '100%', sm: '45%', md: '22%' } }}>
            <Card sx={{ backgroundColor: '#111827', color: 'white', border: '1px solid #1E293B', textAlign: 'center', p: 2, height: '100%', transition: '0.3s', '&:hover': { borderColor: '#00BFFF' } }}>
              <CardContent>
                <Psychology sx={{ fontSize: 45, color: '#00BFFF', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1rem', mb: 1 }}>Resolución de Problemas</Typography>
                <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.85rem' }}>Análisis lógico para encontrar soluciones óptimas.</Typography>
              </CardContent>
            </Card>
          </Box>

          <Box sx={{ width: { xs: '100%', sm: '45%', md: '22%' } }}>
            <Card sx={{ backgroundColor: '#111827', color: 'white', border: '1px solid #1E293B', textAlign: 'center', p: 2, height: '100%', transition: '0.3s', '&:hover': { borderColor: '#00BFFF' } }}>
              <CardContent>
                <Architecture sx={{ fontSize: 45, color: '#00BFFF', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1rem', mb: 1 }}>Visión Espacial</Typography>
                <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.85rem' }}>Facilidad para interpretar y crear planos complejos.</Typography>
              </CardContent>
            </Card>
          </Box>

          <Box sx={{ width: { xs: '100%', sm: '45%', md: '22%' } }}>
            <Card sx={{ backgroundColor: '#111827', color: 'white', border: '1px solid #1E293B', textAlign: 'center', p: 2, height: '100%', transition: '0.3s', '&:hover': { borderColor: '#00BFFF' } }}>
              <CardContent>
                <Lightbulb sx={{ fontSize: 45, color: '#00BFFF', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1rem', mb: 1 }}>Creatividad</Typography>
                <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.85rem' }}>Innovación aplicada al diseño y la programación.</Typography>
              </CardContent>
            </Card>
          </Box>

        </Box>
      </Container>

      
      <Container maxWidth="lg" sx={{ mb: 0, pb: 8 }}>
        <Box sx={{ backgroundColor: '#1E293B', borderRadius: 3, p: 4, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'space-between', border: '1px solid #334155' }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'white', mb: 1 }}>¿Listo para trabajar juntos?</Typography>
            <Typography variant="body2" sx={{ color: '#94A3B8' }}>Ponte en contacto conmigo para empezar tu próximo proyecto.</Typography>
          </Box>
          <Button variant="contained" component={NavLink} to="/contacto" endIcon={<Send />} sx={{ mt: { xs: 3, md: 0 }, backgroundColor: '#FF8C00', color: 'white', fontWeight: 'bold', borderRadius: 5, textTransform: 'none', px: 4, py: 1.5, '&:hover': { backgroundColor: '#E67E00' } }}>
            Contáctame
          </Button>
        </Box>
      </Container>

    </Box>
  );
}

export default Habilidades;