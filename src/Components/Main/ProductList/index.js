import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../../state/products.slice';
import { addToCart } from '../../state/cart.slice';
import { AddCartButton, ProductArticle, ProductCard, ProductImg, ProductName, ProductPrice } from './styles';

  const ProductList = () => {
  const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ProductArticle>
      {products.map((product) => (
        <ProductCard key={product.id}>
          <ProductImg src={product.image} alt={product.title} />
          <ProductName>{product.title}</ProductName>
          <ProductPrice>{product.price.toFixed(2)}</ProductPrice>
          <AddCartButton onClick={() => dispatch(addToCart(product))}>
            Agregar al carrito
          </AddCartButton>
        </ProductCard>
      ))}
    </ProductArticle>
  );
};

export default ProductList;