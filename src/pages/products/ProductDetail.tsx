import { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, Typography, Button, Grid, Chip, Rating,
  CircularProgress, IconButton,
} from '@mui/material';
import { ArrowBack, ArrowForwardIos, ArrowBackIos } from '@mui/icons-material';
import { useProductsStore } from '../../store/productsStore';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentProduct, isLoading, fetchProductById } = useProductsStore();
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    if (id) fetchProductById(Number(id));
    setImgIndex(0);
  }, [id, fetchProductById]);

  const images = useMemo(() => currentProduct?.images || [], [currentProduct]);

  if (isLoading || !currentProduct) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  const p = currentProduct;

  return (
    <Box>
      <Button startIcon={<ArrowBack />} onClick={() => navigate('/dashboard/products')} sx={{ mb: 3 }}>
        Back to Products
      </Button>

      <Card>
        <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
          <Grid container spacing={4}>
            {/* Image Carousel */}
            <Grid item xs={12} md={5}>
              <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', bgcolor: '#F5F5F5' }}>
                <Box
                  component="img"
                  src={images[imgIndex] || p.thumbnail}
                  alt={p.title}
                  sx={{ width: '100%', height: 320, objectFit: 'contain', display: 'block' }}
                />
                {images.length > 1 && (
                  <>
                    <IconButton
                      onClick={() => setImgIndex((i) => (i - 1 + images.length) % images.length)}
                      sx={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.8)' }}
                    >
                      <ArrowBackIos fontSize="small" />
                    </IconButton>
                    <IconButton
                      onClick={() => setImgIndex((i) => (i + 1) % images.length)}
                      sx={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.8)' }}
                    >
                      <ArrowForwardIos fontSize="small" />
                    </IconButton>
                  </>
                )}
              </Box>
              {images.length > 1 && (
                <Box sx={{ display: 'flex', gap: 1, mt: 1.5, justifyContent: 'center' }}>
                  {images.map((img, i) => (
                    <Box
                      key={i}
                      component="img"
                      src={img}
                      alt=""
                      onClick={() => setImgIndex(i)}
                      sx={{
                        width: 56,
                        height: 56,
                        objectFit: 'cover',
                        borderRadius: 1,
                        border: i === imgIndex ? '2px solid #1565C0' : '2px solid transparent',
                        cursor: 'pointer',
                        opacity: i === imgIndex ? 1 : 0.6,
                      }}
                    />
                  ))}
                </Box>
              )}
            </Grid>

            {/* Details */}
            <Grid item xs={12} md={7}>
              <Chip label={p.category} size="small" sx={{ mb: 1.5 }} />
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                {p.title}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Rating value={p.rating} precision={0.1} readOnly />
                <Typography sx={{ color: '#637381', fontSize: 14 }}>{p.rating} / 5</Typography>
              </Box>
              <Typography sx={{ color: '#637381', fontSize: 14, lineHeight: 1.7, mb: 3 }}>
                {p.description}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#1565C0' }}>
                  ${p.price}
                </Typography>
                {p.discountPercentage > 0 && (
                  <Chip label={`${Math.round(p.discountPercentage)}% OFF`} color="error" size="small" />
                )}
              </Box>

              <Grid container spacing={2}>
                {[
                  { label: 'Brand', value: p.brand || '—' },
                  { label: 'Category', value: p.category },
                  { label: 'Stock', value: p.stock },
                ].map((item) => (
                  <Grid item xs={6} sm={4} key={item.label}>
                    <Typography sx={{ fontSize: 12, color: '#9E9E9E', fontWeight: 500 }}>{item.label}</Typography>
                    <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{item.value}</Typography>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ProductDetail;
