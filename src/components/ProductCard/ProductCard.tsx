import React from "react";
import { Card, CardContent, CardMedia, Typography } from "@mui/material";

interface ProductCardProps {
  title: string;
  price: number;
  image: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ title, price, image }) => (
  <Card sx={{ maxWidth: 300 }}>
    <CardMedia component="img" height="200" image={image} alt={title} />
    <CardContent>
      <Typography variant="h6">{title}</Typography>
      <Typography variant="body2">${price}</Typography>
    </CardContent>
  </Card>
);

export default ProductCard;
