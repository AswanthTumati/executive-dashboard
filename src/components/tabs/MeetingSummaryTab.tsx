import React, { useState } from 'react';
import { Box, Paper, Typography, List, ListItemButton, Chip, Grid } from '@mui/material';
import VideocamIcon from '@mui/icons-material/Videocam';
import EventIcon from '@mui/icons-material/Event';

interface Meeting {
  id: number;
  title: string;
  duration: string;
  attendees: number;
  time: string;
  date: string;
  status: 'positive' | 'neutral';
}

const MeetingSummaryTab: React.FC = () => {
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);

  const meetings: Meeting[] = [
    {
      id: 1,
      title: 'Executive Leadership Team Meeting',
      duration: '90 minutes',
      attendees: 8,
      time: 'Today, 10:00 AM',
      date: 'Today',
      status: 'positive',
    },
    {
      id: 2,
      title: 'Board Strategy Session',
      duration: '120 minutes',
      attendees: 4,
      time: 'Yesterday, 2:00 PM',
      date: 'Yesterday',
      status: 'positive',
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
              bgcolor: '#10B981',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <VideocamIcon sx={{ color: 'white', fontSize: 28 }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Teams Meeting Summary Agent
            </Typography>
            <Typography variant="body2" color="text.secondary">
              AI-powered meeting analysis for John CEO
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            {meetings.length} meetings available
          </Typography>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper elevation={0} sx={{ border: '1px solid #E5E7EB', borderRadius: 2, overflow: 'hidden' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid #E5E7EB', bgcolor: '#FAFAFA' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                Your Recent Meetings
              </Typography>
            </Box>
            <List sx={{ p: 0 }}>
              {meetings.map((meeting, index) => (
                <ListItemButton
                  key={meeting.id}
                  onClick={() => setSelectedMeeting(meeting)}
                  sx={{
                    borderBottom: index < meetings.length - 1 ? '1px solid #E5E7EB' : 'none',
                    bgcolor: selectedMeeting?.id === meeting.id ? '#F3F4F6' : 'white',
                    py: 2.5,
                    px: 2.5,
                    '&:hover': { bgcolor: '#F9FAFB' },
                    display: 'block',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 1 }}>
                    <VideocamIcon sx={{ color: '#10B981', fontSize: 24 }} />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {meeting.title}
                      </Typography>
                      <Chip
                        label={meeting.status}
                        size="small"
                        sx={{
                          bgcolor: '#D1FAE5',
                          color: '#065F46',
                          fontWeight: 600,
                          fontSize: '0.7rem',
                          height: 20,
                          mb: 1,
                        }}
                      />
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          ⏱️ {meeting.duration}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          👥 {meeting.attendees} attendees
                        </Typography>
                      </Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                        📅 {meeting.time}
                      </Typography>
                    </Box>
                  </Box>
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
            {selectedMeeting ? (
              <Box sx={{ width: '100%' }}>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                    {selectedMeeting.title}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                    <Chip
                      label={selectedMeeting.status}
                      sx={{
                        bgcolor: '#D1FAE5',
                        color: '#065F46',
                        fontWeight: 600,
                      }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      ⏱️ {selectedMeeting.duration}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      👥 {selectedMeeting.attendees} attendees
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      📅 {selectedMeeting.time}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ p: 3, bgcolor: '#F9FAFB', borderRadius: 2, mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#10B981' }}>
                    🤖 AI-Powered Meeting Summary
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Key discussion points and outcomes from this meeting:
                  </Typography>
                  <Box component="ul" sx={{ pl: 2, mb: 0 }}>
                    <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Reviewed Q4 performance metrics and exceeded targets by 12%
                    </Typography>
                    <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Discussed strategic initiatives for 2025 planning cycle
                    </Typography>
                    <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Action items assigned to leadership team members
                    </Typography>
                    <Typography component="li" variant="body2" color="text.secondary">
                      Next meeting scheduled for follow-up on key decisions
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ p: 3, bgcolor: '#EEF2FF', borderRadius: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: '#5B4DFF' }}>
                    📋 Action Items
                  </Typography>
                  <Box component="ul" sx={{ pl: 2, mb: 0 }}>
                    <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Prepare board presentation - Due: Next week
                    </Typography>
                    <Typography component="li" variant="body2" color="text.secondary">
                      Review investment proposals - Due: End of month
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ) : (
              <Box sx={{ textAlign: 'center' }}>
                <EventIcon sx={{ fontSize: 80, color: '#D1D5DB', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  Select a meeting to generate AI-powered summary and action items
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

export default MeetingSummaryTab;

