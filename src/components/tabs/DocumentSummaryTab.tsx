import React, { useState } from 'react';
import { Box, Paper, Typography, List, ListItemButton, Grid } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

interface Document {
  id: number;
  name: string;
  size: string;
  department: string;
  time: string;
  icon: string;
  type: 'docx' | 'xlsx' | 'pptx';
}

const DocumentSummaryTab: React.FC = () => {
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);

  const documents: Document[] = [
    {
      id: 1,
      name: 'Executive Summary Q4 2024.docx',
      size: '3.2 MB',
      department: 'CEO Office',
      time: '1 hour ago',
      icon: '📄',
      type: 'docx',
    },
    {
      id: 2,
      name: 'Strategic Investment Analysis.xlsx',
      size: '5.8 MB',
      department: 'Strategy Team',
      time: '3 hours ago',
      icon: '📊',
      type: 'xlsx',
    },
    {
      id: 3,
      name: 'Board Presentation Q4.pptx',
      size: '12.4 MB',
      department: 'CEO Office',
      time: '2 days ago',
      icon: '📑',
      type: 'pptx',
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
              bgcolor: '#8B7FFF',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <DescriptionIcon sx={{ color: 'white', fontSize: 28 }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Document Summary Agent
            </Typography>
            <Typography variant="body2" color="text.secondary">
              AI-powered document analysis for John CEO
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            {documents.length} documents available
          </Typography>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper elevation={0} sx={{ border: '1px solid #E5E7EB', borderRadius: 2, overflow: 'hidden' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid #E5E7EB', bgcolor: '#FAFAFA' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                Your Documents
              </Typography>
            </Box>
            <List sx={{ p: 0 }}>
              {documents.map((doc, index) => (
                <ListItemButton
                  key={doc.id}
                  onClick={() => setSelectedDocument(doc)}
                  sx={{
                    borderBottom: index < documents.length - 1 ? '1px solid #E5E7EB' : 'none',
                    bgcolor: selectedDocument?.id === doc.id ? '#F3F4F6' : 'white',
                    py: 2.5,
                    px: 2.5,
                    '&:hover': { bgcolor: '#F9FAFB' },
                    display: 'block',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 1 }}>
                    <Typography sx={{ fontSize: 28 }}>{doc.icon}</Typography>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {doc.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                        {doc.size}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                        👤 {doc.department}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                        ⏰ {doc.time}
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
            {selectedDocument ? (
              <Box sx={{ width: '100%' }}>
                <Box sx={{ mb: 3, textAlign: 'center' }}>
                  <Typography sx={{ fontSize: 60, mb: 2 }}>{selectedDocument.icon}</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                    {selectedDocument.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedDocument.size} • {selectedDocument.department} • {selectedDocument.time}
                  </Typography>
                </Box>
                <Box sx={{ mt: 4, p: 3, bgcolor: '#F9FAFB', borderRadius: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#8B7FFF' }}>
                    🤖 AI-Powered Summary
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    This document contains strategic information relevant to the upcoming board meeting. Key highlights include:
                  </Typography>
                  <Box component="ul" sx={{ pl: 2, mb: 0 }}>
                    <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Financial performance metrics for Q4 2024
                    </Typography>
                    <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Strategic initiatives and their progress status
                    </Typography>
                    <Typography component="li" variant="body2" color="text.secondary">
                      Key recommendations for board consideration
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ mt: 2, p: 3, bgcolor: '#EEF2FF', borderRadius: 2 }}>
                  <Typography variant="caption" color="text.secondary">
                    💡 Personalized for John CEO • Generated insights based on document content
                  </Typography>
                </Box>
              </Box>
            ) : (
              <Box sx={{ textAlign: 'center' }}>
                <InsertDriveFileIcon sx={{ fontSize: 80, color: '#D1D5DB', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  Select a document to generate AI-powered summary and insights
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

export default DocumentSummaryTab;

