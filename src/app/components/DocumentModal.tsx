import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, IconButton, Box, Typography, Button } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

interface DocumentModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  pages: string[];
}

export function DocumentModal({ open, onClose, title, pages }: DocumentModalProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const handleNextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleClose = () => {
    setCurrentPage(0);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: 3,
          boxShadow: (theme) => theme.shadows[24],
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid',
          borderColor: 'divider',
          py: 2,
          px: 3,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 500, fontSize: '1rem' }}>
          {title}
        </Typography>
        <IconButton
          onClick={handleClose}
          size="small"
          sx={{
            color: 'text.secondary',
            '&:hover': { bgcolor: 'action.hover' },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent
        sx={{
          p: 4,
          minHeight: 400,
          bgcolor: 'background.default',
        }}
      >
        <Box
          sx={{
            bgcolor: 'background.paper',
            borderRadius: 2,
            p: 3,
            border: '1px solid',
            borderColor: 'divider',
            minHeight: 350,
            whiteSpace: 'pre-wrap',
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: 'text.primary',
              lineHeight: 1.8,
            }}
          >
            {pages[currentPage]}
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mt: 3,
          }}
        >
          <Button
            startIcon={<NavigateBeforeIcon />}
            onClick={handlePrevPage}
            disabled={currentPage === 0}
            size="small"
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Previous
          </Button>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Page {currentPage + 1} of {pages.length}
          </Typography>
          <Button
            endIcon={<NavigateNextIcon />}
            onClick={handleNextPage}
            disabled={currentPage === pages.length - 1}
            size="small"
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Next
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
