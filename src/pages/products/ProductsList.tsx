import { useEffect, useState, useCallback, memo } from 'react';
import {
  Box, TextField, Grid, Card, CardMedia, CardContent, Typography,
  Rating, Chip, CircularProgress, Alert, MenuItem, Select, FormControl,
  InputLabel, Skeleton, Pagination,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useProductsStore } from '../../store/productsStore';
import { useDebouncedSearch } from '../../hooks/useDebouncedSearch';
import { Product } from '../../types';

const ProductCard = memo(({ product, onClick }: { product: Product; onClick: () => void }) => (
  <Card
    onClick={onClick}
    sx={{
      cursor: 'pointer',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' },
    }}
  >
    <CardMedia
      component="img"
      height="180"
      image={product.thumbnail}
      alt={product.title}
      sx={{ objectFit: 'cover' }}
    />
    <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <Chip label={product.category} size="small" sx={{ alignSelf: 'flex-start', mb: 1, fontSize: 11 }} />
      <Typography sx={{ fontSize: 15, fontWeight: 600, mb: 0.5, lineHeight: 1.3 }} noWrap>
        {product.title}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
        <Rating value={product.rating} precision={0.1} size="small" readOnly />
        <Typography sx={{ fontSize: 12, color: '#637381' }}>{product.rating}</Typography>
      </Box>
      <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography sx={{ fontSize: 18, fontWeight: 700, color: '#1565C0' }}>
          ${product.price}
        </Typography>
        {product.discountPercentage > 0 && (
          <Chip label={`-${Math.round(product.discountPercentage)}%`} size="small" color="error" sx={{ fontSize: 11 }} />
        )}
      </Box>
    </CardContent>
  </Card>
));
ProductCard.displayName = 'ProductCard';

const ProductsList = () => {
  const { products, total, categories, isLoading, error, fetchProducts, fetchCategories } = useProductsStore();
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('');
  const navigate = useNavigate();
  const limit = 12;

  const handleSearchCallback = useCallback(
    (q: string) => {
      setPage(1);
      setCategory('');
      fetchProducts(limit, 0, q, '');
    },
    [fetchProducts]
  );

  const { searchTerm, handleSearch } = useDebouncedSearch(handleSearchCallback);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts(limit, (page - 1) * limit, searchTerm, category);
  }, [page, category, fetchProducts, searchTerm]);

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    setPage(1);
    handleSearch('');
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>Products</Typography>
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          <TextField
            placeholder="Search products..."
            size="small"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            sx={{ minWidth: 220 }}
          />
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={category}
              label="Category"
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              <MenuItem value="">All</MenuItem>
              {categories.map((cat: any) => (
                <MenuItem key={cat.slug || cat} value={cat.slug || cat}>
                  {cat.name || cat}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3}>
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                <Skeleton variant="rounded" height={300} sx={{ borderRadius: 3 }} />
              </Grid>
            ))
          : products.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <ProductCard product={product} onClick={() => navigate(`/dashboard/products/${product.id}`)} />
              </Grid>
            ))}
      </Grid>

      {!isLoading && totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination count={totalPages} page={page} onChange={(_, p) => setPage(p)} color="primary" />
        </Box>
      )}
    </Box>
  );
};

export default ProductsList;
