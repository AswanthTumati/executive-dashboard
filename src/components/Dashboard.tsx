import React, { useState } from 'react';
import { Box, Paper, Tabs, Tab, Typography } from '@mui/material';
import AssessmentIcon from '@mui/icons-material/Assessment';
import EmailIcon from '@mui/icons-material/Email';
import DescriptionIcon from '@mui/icons-material/Description';
import VideocamIcon from '@mui/icons-material/Videocam';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import OverviewTab from './tabs/OverviewTab';
import EmailSummaryTab from './tabs/EmailSummaryTab';
import DocumentSummaryTab from './tabs/DocumentSummaryTab';
import MeetingSummaryTab from './tabs/MeetingSummaryTab';
import AnalyticsTab from './tabs/AnalyticsTab';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const Dashboard: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Box>
      <Paper elevation={0} sx={{ bgcolor: 'white', mb: 3, borderRadius: 2 }}>
        <Box sx={{ px: 3, pt: 3, pb: 0 }}>
          <Typography variant="h5" sx={{ fontWeight: 600, color: '#5B4DFF', mb: 0.5 }}>
            Executive Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Complete organizational overview and strategic insights
          </Typography>
          
        </Box>

        <Box sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label="dashboard tabs">
            <Tab icon={<AssessmentIcon />} iconPosition="start" label="Overview" />
            <Tab icon={<EmailIcon />} iconPosition="start" label="Email Summary" />
            <Tab icon={<DescriptionIcon />} iconPosition="start" label="Document Summary" />
            <Tab icon={<VideocamIcon />} iconPosition="start" label="Meeting Summary" />
            <Tab icon={<AnalyticsIcon />} iconPosition="start" label="Analytics" />
          </Tabs>
        </Box>

        <TabPanel value={tabValue} index={0}>
          <OverviewTab />
        </TabPanel>
        <TabPanel value={tabValue} index={1}>
          <EmailSummaryTab />
        </TabPanel>
        <TabPanel value={tabValue} index={2}>
          <DocumentSummaryTab />
        </TabPanel>
        <TabPanel value={tabValue} index={3}>
          <MeetingSummaryTab />
        </TabPanel>
        <TabPanel value={tabValue} index={4}>
          <AnalyticsTab />
        </TabPanel>
      </Paper>
    </Box>
  );
};

export default Dashboard;

