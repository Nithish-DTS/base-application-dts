import React, { useState } from 'react';
import { Box, Link as MuiLink, Typography } from '@mui/material';
import { useAppSettings } from '../context/AppSettingsContext';
import { DocumentModal } from './DocumentModal';
import { privacyDocument, termsDocument, statusDocument } from '../data/documents';

type DocumentType = 'privacy' | 'terms' | 'status' | null;

export function AppFooter() {
  const { settings } = useAppSettings();
  const [openDocument, setOpenDocument] = useState<DocumentType>(null);

  const handleOpenDocument = (type: DocumentType) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpenDocument(type);
  };

  const handleCloseDocument = () => {
    setOpenDocument(null);
  };

  const getDocumentData = () => {
    switch (openDocument) {
      case 'privacy':
        return privacyDocument;
      case 'terms':
        return termsDocument;
      case 'status':
        return statusDocument;
      default:
        return { title: '', pages: [] };
    }
  };

  return (
    <>
      <Box
        component="footer"
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: 40,
          bgcolor: 'background.paper',
          borderTop: '1px solid',
          borderColor: 'divider',
          zIndex: (theme) => theme.zIndex.appBar - 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2.5,
        }}
      >
        {/* Left section - Links */}
        <Box sx={{ display: 'flex', gap: 1.75 }}>
          <MuiLink
            href="#"
            onClick={handleOpenDocument('privacy')}
            underline="hover"
            sx={{
              fontSize: 11,
              color: 'text.secondary',
              opacity: 0.7,
              cursor: 'pointer',
              '&:hover': { opacity: 1 },
            }}
          >
            Privacy
          </MuiLink>
          <MuiLink
            href="#"
            onClick={handleOpenDocument('terms')}
            underline="hover"
            sx={{
              fontSize: 11,
              color: 'text.secondary',
              opacity: 0.7,
              cursor: 'pointer',
              '&:hover': { opacity: 1 },
            }}
          >
            Terms
          </MuiLink>
          <MuiLink
            href="#"
            onClick={handleOpenDocument('status')}
            underline="hover"
            sx={{
              fontSize: 11,
              color: 'text.secondary',
              opacity: 0.7,
              cursor: 'pointer',
              '&:hover': { opacity: 1 },
            }}
          >
            Status
          </MuiLink>
        </Box>

        {/* Center section - Copyright */}
        <Typography
          sx={{
            fontSize: 11,
            color: 'text.secondary',
            display: { xs: 'none', sm: 'block' },
          }}
        >
          {settings.footerCopyright}
        </Typography>

        {/* Right section - Powered by */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Box
            sx={{
              width: 16,
              height: 16,
              borderRadius: 0.5,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 7,
              fontWeight: 800,
            }}
          >
            OE
          </Box>
          <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>
            {settings.footerPoweredBy}
          </Typography>
        </Box>
      </Box>

      {openDocument && (
        <DocumentModal
          open={!!openDocument}
          onClose={handleCloseDocument}
          title={getDocumentData().title}
          pages={getDocumentData().pages}
        />
      )}
    </>
  );
}
