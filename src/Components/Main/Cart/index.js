import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from '../../state/cart.slice';
import { ArticleCart, CardCart, CartProductImg, CartPriceProduct, CartProductName, RemoveButton, TitleCart, CartTotal, CartTotalPrice } from './styles';

const Cart = () => {
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    // Total de productos
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    // Total a pagar
    const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <ArticleCart>
            <TitleCart>Carrito de Compras</TitleCart>
            {cart.length === 0 ? (
                <h2>Carrito vacío</h2>
            ) : (
                <>
                    {cart.map((item) => (
                        <CardCart key={item.id}>
                            {item.image && (
                             <CartProductImg src={item.image} alt={item.title} width={100} /> )}
                            <CartProductName>{item.title}  </CartProductName>
                            <CartPriceProduct>${item.price} x {item.quantity} = ${item.price * item.quantity}</CartPriceProduct>
                            <RemoveButton onClick={() => dispatch(removeFromCart(item.id))}>
                                Quitar
                            </RemoveButton>
                        </CardCart>
                    ))}
                    <CartTotal>
                    <CartTotalPrice>Total de productos: {totalItems}</CartTotalPrice>
                    <CartTotalPrice>Total a pagar: ${totalPrice.toFixed(2)}</CartTotalPrice>
                    </CartTotal>
                </>
            )}
        </ArticleCart>
    );
};

export default Cart;