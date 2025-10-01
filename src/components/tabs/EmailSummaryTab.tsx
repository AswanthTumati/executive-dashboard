import React, { useState } from 'react';
import { Box, Paper, Typography, List, ListItem, ListItemButton, Chip, Avatar, Grid } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import MailOutlineIcon from '@mui/icons-material/MailOutline';

interface Email {
  id: number;
  sender: string;
  subject: string;
  preview: string;
  time: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
  icon: string;
}

const EmailSummaryTab: React.FC = () => {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);

  const emails: Email[] = [
    {
      id: 1,
      sender: 'Board of Directors',
      subject: 'Q4 Board Meeting Preparation Required',
      preview: 'Hi John, we need to prepare for the upcoming Q4 board meeting. Please provide the executive summary, financial projections, and strategic initiatives...',
      time: '2 hours ago',
      priority: 'high',
      category: 'governance',
      icon: '👔',
    },
    {
      id: 2,
      sender: 'Investment Committee',
      subject: 'Strategic Investment Opportunity - TechCorp Acquisition',
      preview: 'We have identified a strategic acquisition opportunity with TechCorp. Their valuation is $145M with annual revenue of $12M. The strategic fit score is 92...',
      time: '4 hours ago',
      priority: 'high',
      category: 'strategy',
      icon: '💼',
    },
    {
      id: 3,
      sender: 'CFO',
      subject: 'Monthly Financial Summary - November 2024',
      preview: 'Financial overview for November shows revenue growth of 8.5% compared to previous month...',
      time: '6 hours ago',
      priority: 'medium',
      category: 'finance',
      icon: '💰',
    },
  ];

  return (
    <Box sx={{ px: 3 }}>
      <Paper elevation={0} sx={{ p: 2.5, mb: 3, border: '1px solid #E5E7EB', borderRadius: 2, bgcolor: '#F9FAFB' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              bgcolor: '#5B4DFF',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <EmailIcon sx={{ color: 'white', fontSize: 28 }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Email Summary Agent
            </Typography>
            <Typography variant="body2" color="text.secondary">
              AI-powered email management for John CEO
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            {emails.length} emails • 0 replied
          </Typography>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper elevation={0} sx={{ border: '1px solid #E5E7EB', borderRadius: 2, overflow: 'hidden' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid #E5E7EB', bgcolor: '#FAFAFA' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                Your Inbox
              </Typography>
            </Box>
            <List sx={{ p: 0 }}>
              {emails.map((email, index) => (
                <ListItemButton
                  key={email.id}
                  onClick={() => setSelectedEmail(email)}
                  sx={{
                    borderBottom: index < emails.length - 1 ? '1px solid #E5E7EB' : 'none',
                    bgcolor: selectedEmail?.id === email.id ? '#F3F4F6' : 'white',
                    py: 2.5,
                    px: 2.5,
                    '&:hover': { bgcolor: '#F9FAFB' },
                    display: 'block',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 1 }}>
                    <Typography sx={{ fontSize: 20 }}>{email.icon}</Typography>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {email.sender}
                      </Typography>
                      <Chip
                        label={email.priority}
                        size="small"
                        sx={{
                          bgcolor: email.priority === 'high' ? '#FEE2E2' : '#FEF3C7',
                          color: email.priority === 'high' ? '#DC2626' : '#D97706',
                          fontWeight: 600,
                          fontSize: '0.7rem',
                          height: 20,
                        }}
                      />
                    </Box>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {email.subject}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      fontSize: '0.85rem',
                    }}
                  >
                    {email.preview}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                    ⏰ {email.time}
                  </Typography>
                </ListItemButton>
              ))}
            </List>
          </Paper>
        </Grid>

        <Grid item xs={12} md={7}>
          <Paper
            elevation={0}
            sx={{
              border: '1px solid #E5E7EB',
              borderRadius: 2,
              p: 4,
              minHeight: 400,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {selectedEmail ? (
              <Box sx={{ width: '100%' }}>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                    {selectedEmail.subject}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Avatar sx={{ bgcolor: '#5B4DFF' }}>
                      {selectedEmail.sender.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {selectedEmail.sender}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {selectedEmail.time}
                      </Typography>
                    </Box>
                    <Chip
                      label={selectedEmail.priority}
                      size="small"
                      sx={{
                        bgcolor: selectedEmail.priority === 'high' ? '#FEE2E2' : '#FEF3C7',
                        color: selectedEmail.priority === 'high' ? '#DC2626' : '#D97706',
                        fontWeight: 600,
                        ml: 'auto',
                      }}
                    />
                  </Box>
                </Box>
                <Typography variant="body1" sx={{ lineHeight: 1.7, color: '#374151' }}>
                  {selectedEmail.preview}
                </Typography>
                <Box sx={{ mt: 4, p: 3, bgcolor: '#F9FAFB', borderRadius: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: '#5B4DFF' }}>
                    🤖 AI-Powered Reply Suggestion
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Personalized for John CEO • Ready to send or customize
                  </Typography>
                </Box>
              </Box>
            ) : (
              <Box sx={{ textAlign: 'center' }}>
                <MailOutlineIcon sx={{ fontSize: 80, color: '#D1D5DB', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  Select an email to view details and generate AI-powered replies
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Personalized for John CEO
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EmailSummaryTab;

