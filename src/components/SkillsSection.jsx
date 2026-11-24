import { Box, Typography, Container, Grid, LinearProgress } from '@mui/material';

function SkillsSection() {
  return (
    <Box sx={{ backgroundColor: '#0B0F19', color: 'white', py: 10 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 5 }}>
          Mis <span style={{ color: '#00BFFF' }}>Habilidades</span>
        </Typography>
        
        <Grid container spacing={8}>
         
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 4 }}>
              <Box sx={{ width: 50, height: 50, backgroundColor: '#E51020', borderRadius: 2, mr: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '1.5rem', color: 'white' }}>A</Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>AutoCAD</Typography>
                <Typography variant="body2" sx={{ color: '#64748B', maxWidth: '250px' }}>Diseño y documentación de planos 2D y 3D.</Typography>
              </Box>
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ width: '100px' }}>Diseño 2D</Typography>
                <LinearProgress variant="determinate" value={90} sx={{ flexGrow: 1, mx: 2, height: 8, borderRadius: 4, backgroundColor: '#1E293B', '& .MuiLinearProgress-bar': { backgroundColor: '#00BFFF' } }} />
                <Typography variant="body2">90%</Typography>
              </Box>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ width: '100px' }}>Modelado 3D</Typography>
                <LinearProgress variant="determinate" value={85} sx={{ flexGrow: 1, mx: 2, height: 8, borderRadius: 4, backgroundColor: '#1E293B', '& .MuiLinearProgress-bar': { backgroundColor: '#00BFFF' } }} />
                <Typography variant="body2">85%</Typography>
              </Box>
            </Box>
          </Grid>

          
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 4 }}>
              <Box sx={{ width: 50, height: 50, mr: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#00BFFF', fontSize: '40px' }}>⚛</Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>React</Typography>
                <Typography variant="body2" sx={{ color: '#64748B', maxWidth: '250px' }}>Desarrollo de interfaces web modernas.</Typography>
              </Box>
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ width: '100px' }}>JavaScript</Typography>
                <LinearProgress variant="determinate" value={80} sx={{ flexGrow: 1, mx: 2, height: 8, borderRadius: 4, backgroundColor: '#1E293B', '& .MuiLinearProgress-bar': { backgroundColor: '#FF8C00' } }} />
                <Typography variant="body2">80%</Typography>
              </Box>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ width: '100px' }}>React</Typography>
                <LinearProgress variant="determinate" value={70} sx={{ flexGrow: 1, mx: 2, height: 8, borderRadius: 4, backgroundColor: '#1E293B', '& .MuiLinearProgress-bar': { backgroundColor: '#FF8C00' } }} />
                <Typography variant="body2">70%</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default SkillsSection;