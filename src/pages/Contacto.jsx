import { Box, Typography, Container, Grid, TextField, Button, Card, CardContent, Link, IconButton } from '@mui/material';
import { Email, Phone, LocationOn, Facebook, Instagram, GitHub, Send } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import edificioImg from '../assets/edificio1.jpg';

function Contacto() {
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
            Ponte en <span style={{ color: '#00BFFF' }}>Contacto</span>
          </Typography>
          <Typography variant="body1" sx={{ color: '#E2E8F0', maxWidth: '700px', mx: 'auto', fontSize: '1.1rem' }}>
            ¿Tienes un proyecto en mente o necesitas asesoría técnica? Estoy listo para ayudarte. Llena el formulario o contáctame directamente.
          </Typography>
        </Container>
      </Box>

      
      <Container maxWidth="lg" sx={{ mb: 10, mt: -4 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 6 }}>
          
          
          <Box sx={{ width: { xs: '100%', md: '55%' } }}>
            <Card sx={{ backgroundColor: '#111827', borderRadius: 3, border: '1px solid #1E293B', p: 2 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 4 }}>
                  Envíame un mensaje
                </Typography>
                
                <form action="https://formsubmit.co/jaimeaxellugo28@gmail.com" method="POST">
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <TextField 
                        fullWidth 
                        label="Nombre completo" 
                        variant="outlined" 
                        name="name"
                        required
                        sx={{ 
                          input: { color: 'white' }, 
                          label: { color: '#94A3B8' },
                          fieldset: { borderColor: '#334155' },
                          '& .MuiOutlinedInput-root:hover fieldset': { borderColor: '#00BFFF' },
                          '& .MuiOutlinedInput-root.Mui-focused fieldset': { borderColor: '#00BFFF' }
                        }} 
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField 
                        fullWidth 
                        label="Correo electrónico" 
                        type="email" 
                        variant="outlined" 
                        name="email"
                        required
                        sx={{ 
                          input: { color: 'white' }, 
                          label: { color: '#94A3B8' },
                          fieldset: { borderColor: '#334155' },
                          '& .MuiOutlinedInput-root:hover fieldset': { borderColor: '#00BFFF' },
                          '& .MuiOutlinedInput-root.Mui-focused fieldset': { borderColor: '#00BFFF' }
                        }} 
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField 
                        fullWidth 
                        label="Asunto" 
                        variant="outlined" 
                        name="subject"
                        sx={{ 
                          input: { color: 'white' }, 
                          label: { color: '#94A3B8' },
                          fieldset: { borderColor: '#334155' },
                          '& .MuiOutlinedInput-root:hover fieldset': { borderColor: '#00BFFF' },
                          '& .MuiOutlinedInput-root.Mui-focused fieldset': { borderColor: '#00BFFF' }
                        }} 
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField 
                        fullWidth 
                        label="Mensaje" 
                        multiline 
                        rows={4} 
                        variant="outlined" 
                        name="message"
                        required
                        sx={{ 
                          textarea: { color: 'white' }, 
                          label: { color: '#94A3B8' },
                          fieldset: { borderColor: '#334155' },
                          '& .MuiOutlinedInput-root:hover fieldset': { borderColor: '#00BFFF' },
                          '& .MuiOutlinedInput-root.Mui-focused fieldset': { borderColor: '#00BFFF' }
                        }} 
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Button 
                        type="submit" 
                        variant="contained" 
                        endIcon={<Send />}
                        fullWidth
                        sx={{ 
                          backgroundColor: '#FF8C00', 
                          color: 'white', 
                          fontWeight: 'bold', 
                          borderRadius: 2, 
                          textTransform: 'none', 
                          py: 1.5,
                          fontSize: '1rem',
                          '&:hover': { backgroundColor: '#E67E00' }
                        }}
                      >
                        Enviar Mensaje
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>
          </Box>

          
          <Box sx={{ width: { xs: '100%', md: '45%' } }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 4 }}>
              Información de Contacto
            </Typography>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, backgroundColor: '#111827', p: 2.5, borderRadius: 2, border: '1px solid #1E293B' }}>
                <Box sx={{ backgroundColor: 'rgba(0, 191, 255, 0.1)', p: 1.5, borderRadius: 2, display: 'flex' }}>
                  <Email sx={{ color: '#00BFFF', fontSize: 30 }} />
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ color: '#94A3B8', mb: 0.5 }}>Correo Electrónico</Typography>
                  <Link href="mailto:jaimeaxellugo28@gmail.com" underline="hover" sx={{ color: 'white', fontWeight: 'bold' }}>
                    jaimeaxellugo28@gmail.com
                  </Link>
                  <br/>
                  <Link href="mailto:000016872@gmail.com" underline="hover" sx={{ color: '#94A3B8', fontSize: '0.9rem' }}>
                    000016872@gmail.com
                  </Link>
                </Box>
              </Box>

              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, backgroundColor: '#111827', p: 2.5, borderRadius: 2, border: '1px solid #1E293B' }}>
                <Box sx={{ backgroundColor: 'rgba(0, 191, 255, 0.1)', p: 1.5, borderRadius: 2, display: 'flex' }}>
                  <Phone sx={{ color: '#00BFFF', fontSize: 30 }} />
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ color: '#94A3B8', mb: 0.5 }}>Teléfono</Typography>
                  <Link href="tel:+524441841398" underline="hover" sx={{ color: 'white', fontWeight: 'bold' }}>
                    +52 444 184 1398
                  </Link>
                </Box>
              </Box>

            
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, backgroundColor: '#111827', p: 2.5, borderRadius: 2, border: '1px solid #1E293B' }}>
                <Box sx={{ backgroundColor: 'rgba(0, 191, 255, 0.1)', p: 1.5, borderRadius: 2, display: 'flex' }}>
                  <LocationOn sx={{ color: '#00BFFF', fontSize: 30 }} />
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ color: '#94A3B8', mb: 0.5 }}>Ubicación</Typography>
                  <Typography variant="body1" sx={{ color: 'white', fontWeight: 'bold' }}>
                    Los Fresnos, 78433 Soledad de Graciano Sánchez, S.L.P.
                  </Typography>
                </Box>
              </Box>

              
              <Box sx={{ mt: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                  Sígueme en redes
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <IconButton 
                    component="a" 
                    href="https://www.facebook.com/jaimeaxel.lugovazquez" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    sx={{ backgroundColor: '#1E293B', color: 'white', border: '1px solid #334155', '&:hover': { backgroundColor: '#00BFFF', color: '#000' } }}
                  >
                    <Facebook />
                  </IconButton>
                  <IconButton 
                    component="a" 
                    href="https://www.instagram.com/jaime_axel_28/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    sx={{ backgroundColor: '#1E293B', color: 'white', border: '1px solid #334155', '&:hover': { backgroundColor: '#00BFFF', color: '#000' } }}
                  >
                    <Instagram />
                  </IconButton>
                  <IconButton 
                    component="a" 
                    href="https://github.com/Axelvz28/portafolio-axel" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    sx={{ backgroundColor: '#1E293B', color: 'white', border: '1px solid #334155', '&:hover': { backgroundColor: '#00BFFF', color: '#000' } }}
                  >
                    <GitHub />
                  </IconButton>
                </Box>
              </Box>

            </Box>
          </Box>

        </Box>
      </Container>

    </Box>
  );
}

export default Contacto;