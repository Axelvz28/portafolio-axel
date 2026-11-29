import { Box, Typography, Container, Card, CardContent, CardMedia, IconButton } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import planoArq from '../assets/planoarquitectonico.jpg';
import modelo3d from '../assets/modelado3d.jpg'; 
import planoEst from '../assets/planoestructural.jpg';

function ProjectsSection() {
  const projects = [
    { title: 'Plano Arquitectónico', subtitle: 'Vivienda Unifamiliar', image: planoArq },
    { title: 'Modelo 3D', subtitle: 'Residencia Moderna', image: modelo3d },
    { title: 'Plano Estructural', subtitle: 'Edificio Comercial', image: planoEst },
  ];

  return (
    <Box sx={{ backgroundColor: '#0B0F19', color: 'white', py: 10 }}>
      <Container maxWidth="lg">
        
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4 }}>
          Proyectos <span style={{ color: '#00BFFF' }}>Destacados</span>
        </Typography>

        
        <Box 
          sx={{ 
            display: 'flex', 
            gap: 4, 
            flexDirection: { xs: 'column', md: 'row' }, 
            justifyContent: 'space-between' 
          }}
        >
          {projects.map((project, index) => (
            <Box key={index} sx={{ flex: 1 }}>
              
              <Card 
                sx={{ 
                  backgroundColor: '#1A2332',
                  color: 'white', 
                  borderRadius: 3, 
                  border: '1px solid #2D3748',
                  boxShadow: 'none',
                  height: '100%', // Para que todas tengan la misma altura
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': { transform: 'translateY(-5px)', transition: '0.3s' }
                }}
              >
                
                <CardMedia
                  component="img"
                  height="180"
                  image={project.image}
                  alt={project.title}
                  sx={{ 
                    backgroundColor: '#0F172A', 
                    objectFit: 'cover', 
                    p: 2 
                  }}
                />

                
                <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 3, flexGrow: 1 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1rem', mb: 0.5 }}>
                      {project.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.85rem' }}>
                      {project.subtitle}
                    </Typography>
                  </Box>
                  
                  <IconButton 
                    size="small" 
                    sx={{ 
                      border: '1px solid #00BFFF', 
                      color: '#00BFFF',
                      '&:hover': { backgroundColor: 'rgba(0, 191, 255, 0.1)' }
                    }}
                  >
                    <ArrowForwardIosIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </CardContent>
              </Card>

            </Box>
          ))}
        </Box>

      </Container>
    </Box>
  );
}

export default ProjectsSection;