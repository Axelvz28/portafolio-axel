import { Box } from '@mui/material';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import SkillsSection from '../components/SkillsSection';
import ContactCTA from '../components/ContactCTA'; 
import Footer from '../components/Footer';

function Home() {
  return (
    <Box sx={{ backgroundColor: '#0B0F19', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactCTA /> 
      <Footer />
    </Box>
  );
}

export default Home;