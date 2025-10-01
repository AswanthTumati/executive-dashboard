import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

const Header: React.FC = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, #5B4DFF 0%, #8B7FFF 100%)',
        color: 'white',
        py: 3,
        px: 4,
        borderRadius: 0,
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.2rem' }}>
            🏢 Executive Command Center
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(255,255,255,0.15)', px: 2, py: 0.5, borderRadius: 1 }}>
          <AutoAwesomeIcon sx={{ fontSize: '1rem' }} />
          <Box>
            <Typography variant="caption" sx={{ fontWeight: 600, display: 'block', lineHeight: 1.2 }}>
              AI-Powered
            </Typography>
            <Typography variant="caption" sx={{ fontSize: '0.65rem', opacity: 0.9, lineHeight: 1 }}>
              Real-time Intelligence
            </Typography>
          </Box>
        </Box>
      </Box>
      <Typography variant="body2" sx={{ mt: 0.5, opacity: 0.95, fontSize: '0.85rem' }}>
        Strategic insights and company-wide analytics
      </Typography>
    </Paper>
  );
};

export default Header;

