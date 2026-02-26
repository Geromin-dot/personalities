import React, { useState } from "react";
import { 
  Container, 
  Typography, 
  Box, 
  Paper, 
  Card, 
  CardMedia, 
  CardContent, 
  CardActions, 
  Button, 
  Collapse, 
  IconButton 
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";


import { personalities } from "./data";

export default function PersonalitiesApp() {

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showBio, setShowBio] = useState(false);


  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % personalities.length);
    setShowBio(false);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + personalities.length) % personalities.length);
    setShowBio(false);
  };

  return (
    <Container 
      maxWidth="sm" 
      sx={{ 
        py: 6, 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center',
        justifyContent: 'center' 
      }}
    >
      
      {}
      <Typography 
        variant="h3" 
        component="h1" 
        align="center" 
        sx={{ fontWeight: 'bold', mb: 3, color: 'primary.main' }}
      >
        My Top Band/Song Artists
      </Typography>

      <Paper 
        elevation={3} 
        sx={{ 
          p: 2, 
          mb: 4, 
          width: '100%', 
          textAlign: 'center', 
          bgcolor: 'background.paper', 
          borderRadius: 2 
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Geromin Roshan Manese</Typography>
        <Typography variant="body1" color="text.secondary">CPEITEL3 | IT3B</Typography>
      </Paper>

      {}
      <Card sx={{ width: '100%', borderRadius: 4, boxShadow: 10, overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height="350"
          image={personalities[currentIndex].img}
          alt={personalities[currentIndex].name}
          sx={{ objectFit: 'cover' }}
        />
        
        <CardContent sx={{ textAlign: 'center' }}>
          <Typography variant="h4" sx={{ mb: 2, fontWeight: 'medium' }}>
            {personalities[currentIndex].name}
          </Typography>
          

          <Collapse in={showBio} timeout="auto" unmountOnExit>
            <Typography variant="body1" sx={{ mt: 2, px: 1, lineHeight: 1.6, textAlign: 'justify' }}>
              {personalities[currentIndex].bio}
            </Typography>
          </Collapse>
        </CardContent>

        <CardActions sx={{ justifyContent: 'space-between', p: 3, borderTop: '1px solid #eee' }}>
          <Box>
            <IconButton onClick={handlePrev} color="primary" sx={{ mr: 1 }}>
              <ArrowBackIosNewIcon />
            </IconButton>
            <IconButton onClick={handleNext} color="primary">
              <ArrowForwardIosIcon />
            </IconButton>
          </Box>
          
          <Button 
            variant="contained" 
            onClick={() => setShowBio(!showBio)}
            endIcon={
              <ExpandMoreIcon 
                sx={{ 
                  transform: showBio ? 'rotate(180deg)' : 'rotate(0deg)', 
                  transition: '0.3s' 
                }} 
              />
            }
          >
            {showBio ? "Show Less" : "Read More"}
          </Button>
        </CardActions>
      </Card>
    </Container>
  );
}