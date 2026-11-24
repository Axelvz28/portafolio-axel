import { Box, Typography, Container, Grid, Card, CardContent, CardMedia, IconButton } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import planoArq from '../assets/planoarquitectonico.jpg'; 
import modelo3d from '../assets/modelado3d.jpg';
import planoEst from '../assets/planoestructural.jpg';

function ProjectsSection() {
  const projects = [
    { title: 'Plano Arquitectónico', type: 'Vivienda Unifamiliar', image: planoArq },
    { title: 'Modelo 3D', type: 'Residencia Moderna', image: modelo3d },
    { title: 'Plano Estructural', type: 'Edificio Comercial', image: planoEst },
  ];

  return (
    <Box sx={{ backgroundColor: '#0B0F19', color: 'white', py: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4 }}>
          Proyectos <span style={{ color: '#00BFFF' }}>Destacados</span>
        </Typography>
        <Grid container spacing={3}>
          {projects.map((proj, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ backgroundColor: '#1E293B', color: 'white', border: '1px solid #334155', borderRadius: 2, display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  height="180"
                  image={proj.image}
                  alt={proj.title}
                  sx={{ backgroundColor: '#0F172A', objectFit: 'cover' }}
                />
                <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                      {proj.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                      {proj.type}
                    </Typography>
                  </Box>
                  <IconButton size="small" sx={{ border: '1px solid #00BFFF', color: '#00BFFF' }}>
                    <ArrowForwardIosIcon sx={{ fontSize: 12 }} />
                  </IconButton>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default ProjectsSection;