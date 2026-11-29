import { Box, Typography, Container, LinearProgress } from '@mui/material';

const SkillBar = ({ label, value, color }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
    <Typography variant="body2" sx={{ width: '120px', fontSize: '0.9rem', color: '#E2E8F0', textAlign: 'left' }}>
      {label}
    </Typography>
    <LinearProgress 
      variant="determinate" 
      value={value} 
      sx={{ 
        flexGrow: 1, 
        mx: 2, 
        height: 8, 
        borderRadius: 4, 
        backgroundColor: '#1E293B', 
        '& .MuiLinearProgress-bar': { backgroundColor: color } 
      }} 
    />
    <Typography variant="body2" sx={{ width: '40px', fontSize: '0.9rem', color: '#E2E8F0', textAlign: 'right' }}>
      {value}%
    </Typography>
  </Box>
);

function SkillsSection() {
  return (
    <Box sx={{ backgroundColor: '#0B0F19', color: 'white', py: 10, textAlign: 'left' }}>
      <Container maxWidth="lg">
        
        
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 5, textAlign: 'left' }}>
          Mis <span style={{ color: '#00BFFF' }}>Habilidades</span>
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 6, md: 0 } }}>
          
          <Box sx={{ flex: 1, pr: { md: 6 }, borderRight: { md: '1px solid #1E293B' } }}>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 5 }}>
              <Box sx={{ 
                width: 50, height: 50, backgroundColor: '#E51020', borderRadius: 2, mr: 2, 
                display: 'flex', justifyContent: 'center', alignItems: 'center', 
                fontWeight: 'bold', fontSize: '1.5rem', color: 'white', flexShrink: 0
              }}>
                A
              </Box>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>AutoCAD</Typography>
                <Typography variant="body2" sx={{ color: '#94A3B8', mt: 0.5, fontSize: '0.85rem' }}>
                  Diseño y documentación de planos 2D y 3D.
                </Typography>
              </Box>
            </Box>
            
           
            <SkillBar label="Diseño 2D" value={90} color="#00BFFF" />
            <SkillBar label="Modelado 3D" value={85} color="#00BFFF" />
            <SkillBar label="Renderizado" value={75} color="#00BFFF" />
          </Box>

          
          <Box sx={{ flex: 1, pl: { md: 6 }, pt: { xs: 4, md: 0 } }}>
            
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 5 }}>
              <Box sx={{ mr: 2, display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                <svg width="45" height="45" viewBox="-11.5 -10.23174 23 20.46348">
                  <circle cx="0" cy="0" r="2.05" fill="#00BFFF"/>
                  <g stroke="#00BFFF" strokeWidth="1" fill="none">
                    <ellipse rx="11" ry="4.2"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                  </g>
                </svg>
              </Box>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>React</Typography>
                <Typography variant="body2" sx={{ color: '#94A3B8', mt: 0.5, fontSize: '0.85rem' }}>
                  Desarrollo de interfaces web modernas.
                </Typography>
              </Box>
            </Box>
            
            
            <SkillBar label="JavaScript" value={80} color="#00BFFF" />
            <SkillBar label="HTML / CSS" value={80} color="#00BFFF" />
            <SkillBar label="React" value={70} color="#00BFFF" />
          </Box>

        </Box>
      </Container>
    </Box>
  );
}

export default SkillsSection;