import { Box, Button, Typography, Paper } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const CollegeProfile = () => {
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <Paper elevation={3} sx={{ p: 3, width: 500, borderRadius: 3 }}>
        <Typography
          variant="h4"
          sx={{
            textAlign: 'center',
            color: 'primary',
            fontWeight: 700,
            fontFamily: 'Poppins, sans-serif',
            mb: 3,
          }}
        >
          Profile
        </Typography>

        <Box sx={{ml:3}}>
          <Typography variant="caption" color="text.secondary">
            Name 
          </Typography>
          <Typography variant="body1" color="text.primary" sx={{ mb: 2 }}>
            {userData.name}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            Email
          </Typography>
          <Typography variant="body1" color="text.primary" sx={{ mb: 2 }}>
            {userData.email}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            Address
          </Typography>
          <Typography variant="body1" color="text.primary" sx={{ mb: 2 }}>
            {userData.profileKey.address}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            Mobile No
          </Typography>
          <Typography variant="body1" color="text.primary" sx={{ mb: 2 }}>
            {userData.profileKey.contactPhone}
          </Typography>
        </Box>

        <Box textAlign="center">
          <Button
            variant="contained"
            color="error"
            sx={{
              mt: 3,
              fontFamily: 'Poppins, sans-serif',
              px: 4,
              py: 1,
              fontWeight: 600,
              fontSize: '15px',
              textTransform: 'capitalize'
            }}
           
          >
            Logout
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default CollegeProfile;
