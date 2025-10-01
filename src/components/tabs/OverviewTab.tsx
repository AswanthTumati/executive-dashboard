import React from 'react';
import { Box, Grid, Paper, Typography, Avatar, Chip, Button } from '@mui/material';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

const OverviewTab: React.FC = () => {
  const performanceData = [
    { month: 'Sep', value: 85 },
    { month: 'Oct', value: 92 },
    { month: 'Nov', value: 88 },
    { month: 'Dec', value: 95 },
  ];

  const activityData = [
    { day: 'Mon', email: 45, meetings: 12, documents: 8 },
    { day: 'Tue', email: 52, meetings: 15, documents: 10 },
    { day: 'Wed', email: 48, meetings: 18, documents: 12 },
    { day: 'Thu', email: 61, meetings: 14, documents: 9 },
    { day: 'Fri', email: 55, meetings: 20, documents: 15 },
  ];

  const productivityData = [
    { name: 'Focused Work', value: 65, color: '#5B4DFF' },
    { name: 'Meetings', value: 25, color: '#FF6B6B' },
    { name: 'Emails', value: 10, color: '#4ECDC4' },
  ];

  const communicationData = [
    { week: 'Week 1', value: 78 },
    { week: 'Week 2', value: 82 },
    { week: 'Week 3', value: 75 },
    { week: 'Week 4', value: 85 },
  ];

  const actionItems = [
    {
      id: 1,
      priority: 'high',
      title: 'High-Priority Emails Require Response',
      subtitle: 'dominic@company.com',
      description: '3 critical emails from key stakeholders are still unanswered today.',
      hasDetails: true,
    },
    {
      id: 2,
      priority: 'high',
      title: 'Security Alert: [Unusual File Access]',
      subtitle: 'Security Notification',
      description: '4 suspicious file access attempts detected during non-working hours.',
      hasDetails: false,
    },
    {
      id: 3,
      priority: 'medium',
      title: 'Strategic Investment Opportunity',
      subtitle: 'Strategy Investment',
      description: '6 potential new markets identified with expansion potential over 35% annually.',
      hasDetails: false,
    },
    {
      id: 4,
      priority: 'medium',
      title: 'Market Expansion Opportunity',
      subtitle: 'Growth Initiatives',
      description: 'European market analysis shows 93M potential customer base.',
      hasDetails: false,
    },
  ];

  const MetricCard = ({ title, value, subtitle, trend, trendValue }: any) => (
    <Paper elevation={0} sx={{ p: 2.5, border: '1px solid #E5E7EB', borderRadius: 2 }}>
      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
        {title}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 0.5 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#1F2937' }}>
          {value}
        </Typography>
        {trend && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {trend === 'up' ? (
              <TrendingUpIcon sx={{ fontSize: 16, color: '#10B981' }} />
            ) : (
              <TrendingDownIcon sx={{ fontSize: 16, color: '#EF4444' }} />
            )}
            <Typography variant="caption" sx={{ color: trend === 'up' ? '#10B981' : '#EF4444' }}>
              {trendValue}
            </Typography>
          </Box>
        )}
      </Box>
      {subtitle && (
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
          {subtitle}
        </Typography>
      )}
    </Paper>
  );

  return (
    <Box sx={{ px: 3 }}>
      <Paper elevation={0} sx={{ p: 2.5, mb: 3, border: '1px solid #E5E7EB', borderRadius: 2, bgcolor: '#FAFAFA' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ width: 48, height: 48, bgcolor: '#5B4DFF', fontWeight: 600 }}>JC</Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>JohnSmith.MBA, John CEO</Typography>
            <Typography variant="body2" color="text.secondary">
              CEO & Board Member • Strategic oversight and major initiatives
            </Typography>
          </Box>
        </Box>
      </Paper>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Emails (Last 7 Days / Yesterday Today)"
            value="82"
            subtitle="↑ 8.2% vs last week"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Team Meetings (Yesterday / This week)"
            value="2,847"
            subtitle="↑ 12.4% increase"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Active Workstream Documents"
            value="4,567"
            subtitle="Across 23 projects"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Key Business Initiatives (On-time Rate for Key)"
            value="12,934"
            subtitle="34 in progress"
          />
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard title="Total Employees" value="342" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard title="Team Productivity Score" value="94%" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard title="Avg Response Time" value="91%" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard title="Workload Balance Across Key Reports" value="96.8%" />
        </Grid>
      </Grid>

      <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid #E5E7EB', borderRadius: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            AI-Powered Action Items (4)
          </Typography>
          <Button variant="text" size="small">View All →</Button>
        </Box>

        {actionItems.map((item) => (
          <Paper
            key={item.id}
            elevation={0}
            sx={{ p: 2.5, mb: 2, border: '1px solid #E5E7EB', borderRadius: 2, '&:last-child': { mb: 0 } }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Typography sx={{ fontSize: 20 }}>
                    {item.priority === 'high' ? '🔴' : '⚪'}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {item.title}
                  </Typography>
                  <Chip
                    label={item.priority}
                    size="small"
                    sx={{
                      bgcolor: item.priority === 'high' ? '#FEE2E2' : '#FEF3C7',
                      color: item.priority === 'high' ? '#DC2626' : '#D97706',
                      fontWeight: 600,
                      fontSize: '0.7rem',
                      height: 20,
                    }}
                  />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5, fontSize: '0.85rem' }}>
                  📧 {item.subtitle}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
                {item.hasDetails && (
                  <Typography
                    variant="caption"
                    sx={{ color: '#5B4DFF', cursor: 'pointer', display: 'block', mt: 1 }}
                  >
                    👁️ View Details →
                  </Typography>
                )}
              </Box>
              <Button
                variant="contained"
                size="small"
                sx={{
                  bgcolor: '#5B4DFF',
                  textTransform: 'none',
                  minWidth: 100,
                  '&:hover': { bgcolor: '#4A3DCC' },
                }}
              >
                🎯 Trigger AI Action
              </Button>
            </Box>
          </Paper>
        ))}
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #E5E7EB', borderRadius: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Executive Performance Trends
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#5B4DFF" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #E5E7EB', borderRadius: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Weekly Activity Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="email" fill="#5B4DFF" />
                <Bar dataKey="meetings" fill="#4ECDC4" />
                <Bar dataKey="documents" fill="#FFB84D" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #E5E7EB', borderRadius: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Productivity Score
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={productivityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name} ${entry.value}%`}
                  outerRadius={70}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {productivityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #E5E7EB', borderRadius: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Communication Efficiency
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={communicationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#5B4DFF" fill="#C7BFFF" />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #E5E7EB', borderRadius: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Team Collaboration
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={[
                { name: 'Week 1', value: 85 },
                { name: 'Week 2', value: 78 },
                { name: 'Week 3', value: 82 },
                { name: 'Week 4', value: 88 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8B7FFF" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default OverviewTab;

