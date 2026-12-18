import React, { useState } from 'react';
import {
  Box,
  Button,
  Collapse,
  Rating,
  TextField,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import ReviewItem from '../Products/ReviewItem';
import useAddReview from '../../hooks/useAddReview';
import { useAuthStore } from '../../store/useAuthStore';
import { useLanguageStore } from '../../store/languageStore';

export default function Reviews({ data, reviewsCount, showReviews, setShowReviews, t }) {
  const token = useAuthStore((state) => state.token);
  const language = useLanguageStore((state) => state.language);
  const isRtl = language === 'ar';
  const navigate = useNavigate();
  const { mutate: addReview, isPending } = useAddReview();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!token) {
      navigate('/Login');
      return;
    }

    if (!rating || !comment.trim()) {
      toast.error(t('productDetails.reviewValidationError'));
      return;
    }

    addReview(
      {
        id: data.id,
        Rating: rating,
        Comment: comment.trim(),
      },
      {
        onSuccess: () => {
          toast.success(t('productDetails.reviewAdded'));
          setComment('');
          setRating(5);
        },
        onError: () => {
          toast.error(t('productDetails.reviewError'));
        },
      }
    );
  };

  return (
    <Box id="reviews" dir={isRtl ? 'rtl' : 'ltr'} sx={{ scrollMarginTop: { xs: 72, md: 100 } }}>
      <Button
        fullWidth
        color="inherit"
        onClick={() => setShowReviews((prev) => !prev)}
        endIcon={showReviews ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        aria-expanded={showReviews}
        sx={{
          justifyContent: 'space-between',
          textTransform: 'none',
          px: { xs: 1, sm: 2, md: 4 },
          py: { xs: 0.75, md: 1 },
          gap: 1,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontSize: { xs: '1.05rem', sm: '1.25rem', md: '1.5rem' },
            textAlign: 'start',
          }}
        >
          {t('productDetails.customerReviews')} ({reviewsCount})
        </Typography>
      </Button>

      <Collapse in={showReviews} unmountOnExit>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 1.5, md: 2 }, pt: { xs: 1.5, md: 2 } }}>
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: { xs: 1.25, md: 1.5 },
              p: { xs: 1.5, sm: 2, md: 2.5 },
              borderRadius: { xs: 2, md: 3 },
              bgcolor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                fontSize: { xs: '0.95rem', md: '1.05rem' },
                textAlign: 'start',
              }}
            >
              {t('productDetails.addReview')}
            </Typography>

            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: { xs: '0.8125rem', md: '0.875rem' } }}>
                {t('productDetails.ratingLabel')}
              </Typography>
              <Rating
                value={rating}
                size="medium"
                onChange={(_, value) => setRating(value ?? 5)}
                sx={{
                  '& .MuiRating-icon': {
                    fontSize: { xs: '1.35rem', sm: '1.5rem' },
                  },
                }}
              />
            </Box>

            <TextField
              fullWidth
              multiline
              minRows={2}
              maxRows={5}
              placeholder={t('productDetails.reviewPlaceholder')}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  fontSize: { xs: '0.875rem', md: '0.95rem' },
                  borderRadius: 2,
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              disabled={isPending}
              sx={{
                alignSelf: { xs: 'stretch', sm: 'flex-start' },
                minWidth: { sm: 160 },
                borderRadius: 90,
                py: { xs: 1.1, md: 1.2 },
                px: 3,
                fontSize: { xs: '0.85rem', md: '0.9rem' },
                textTransform: 'none',
              }}
            >
              {isPending ? t('productDetails.submittingReview') : t('productDetails.submitReview')}
            </Button>
          </Box>

          {reviewsCount === 0 ? (
            <Typography sx={{ color: 'text.secondary', px: { xs: 0.5, md: 1 }, fontSize: { xs: '0.875rem', md: '1rem' } }}>
              {t('productDetails.noReviews')}
            </Typography>
          ) : (
            data.reviews.map((review, index) => (
              <ReviewItem key={review.id ?? index} review={review} />
            ))
          )}
        </Box>
      </Collapse>
    </Box>
  );
}