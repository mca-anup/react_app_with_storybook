// src/components/ProductList/ProductList.tsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../productsSlice";
import { RootState } from "../../store/store";
import ProductCard from "../ProductCard/ProductCard";
import Grid from "@mui/material/Grid";

const ProductList: React.FC = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchProducts() as any); // dispatch thunk
  }, [dispatch]);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    // Parent container
    <Grid container spacing={2}>
      {/* Child items */}
      {items.map((product) => (
        <Grid item key={product.id} xs={12} sm={6} md={4}>
          <ProductCard
            title={product.title}
            price={product.price}
            image={product.image}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductList;
