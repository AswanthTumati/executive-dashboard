import React from 'react';
import { Box, Paper, Typography, Grid } from '@mui/material';
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const AnalyticsTab: React.FC = () => {
  const performanceMetrics = [
    { category: 'Strategic Vision', current: 95, target: 85 },
    { category: 'Market Position', current: 88, target: 80 },
    { category: 'Stakeholder Relations', current: 92, target: 85 },
  ];

  const activityData = [
    { name: 'Strategic', value: 21, color: '#5B4DFF' },
    { name: 'Stakeholder', value: 20, color: '#8B7FFF' },
    { name: 'Market', value: 20, color: '#FFB84D' },
    { name: 'Financial', value: 20, color: '#4ECDC4' },
    { name: 'Innovation', value: 19, color: '#FF6B6B' },
  ];

  const recentActivities = [
    {
      id: 1,
      title: 'Executive Leadership Team Meeting',
      time: '2 hours ago',
      description: 'Strategic alignment session - Confirmed',
    },
    {
      id: 2,
      title: 'Approved $2.3M European expansion budget',
      time: '4 hours ago',
      description: 'Growth initiative funded',
    },
    {
      id: 3,
      title: 'Q4 Financial results review',
      time: '6 hours ago',
      description: '18.2% revenue growth confirmed',
    },
    {
      id: 4,
      title: 'AI Investment strategy discussion',
      time: '1 day ago',
      description: 'Technology roadmap approved',
    },
  ];

  const aiInsights = [
    {
      id: 1,
      text: 'Company valuation increased 12% this quarter to $156M',
      icon: '📈',
    },
    {
      id: 2,
      text: 'Digital transformation ROI reached 145%, exceeding projections',
      icon: '💻',
    },
    {
      id: 3,
      text: 'Market share grew to 3.4%, positioning for industry leadership',
      icon: '🎯',
    },
    {
      id: 4,
      text: 'Employee engagement at 91%, supporting sustainable growth',
      icon: '👥',
    },
  ];

  return (
    <Box sx={{ px: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, color: '#5B4DFF', mb: 3 }}>
        📊 Advanced Analytics for John CEO
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #E5E7EB', borderRadius: 2, height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Performance Metrics
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceMetrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" angle={-15} textAnchor="end" height={80} />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="current" fill="#5B4DFF" name="Current" />
                <Bar dataKey="target" fill="#D1D5DB" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #E5E7EB', borderRadius: 2, height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Activity Overview
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={activityData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={(entry) => `${entry.name} ${entry.value}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {activityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #E5E7EB', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Recent Activities & AI Insights
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                  Recent Activities
                </Typography>
                <Box>
                  {recentActivities.map((activity) => (
                    <Paper
                      key={activity.id}
                      elevation={0}
                      sx={{
                        p: 2,
                        mb: 2,
                        bgcolor: '#F9FAFB',
                        borderRadius: 1,
                        '&:last-child': { mb: 0 },
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                        <Typography sx={{ fontSize: 20 }}>✓</Typography>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                            {activity.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                            {activity.time} • {activity.description}
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  ))}
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                  AI Insights
                </Typography>
                <Box>
                  {aiInsights.map((insight) => (
                    <Paper
                      key={insight.id}
                      elevation={0}
                      sx={{
                        p: 2,
                        mb: 2,
                        bgcolor: '#EEF2FF',
                        borderRadius: 1,
                        '&:last-child': { mb: 0 },
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                        <Typography sx={{ fontSize: 24 }}>{insight.icon}</Typography>
                        <Typography variant="body2" sx={{ color: '#374151', fontWeight: 500 }}>
                          {insight.text}
                        </Typography>
                      </Box>
                    </Paper>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsTab;

