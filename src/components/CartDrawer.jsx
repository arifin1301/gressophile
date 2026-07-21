import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const CartDrawer = () => {
    const { isCartOpen, toggleCart, cartItems, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);

    return (
        <>
            {/* Overlay */}
            <div 
                className={`cart-overlay ${isCartOpen ? 'open' : ''}`} 
                onClick={() => toggleCart(false)}
            ></div>

            {/* Drawer */}
            <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h2>Your Cart</h2>
                    <button className="close-cart-btn" onClick={() => toggleCart(false)}>
                        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                <div className="cart-content">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <p>Your cart is empty.</p>
                            <button className="btn-secondary" onClick={() => toggleCart(false)}>Continue Shopping</button>
                        </div>
                    ) : (
                        <ul className="cart-items-list">
                            {cartItems.map(item => (
                                <li key={item.id} className="cart-item">
                                    <div className="cart-item-image">
                                        <img src={item.imgFront} alt={item.title} />
                                    </div>
                                    <div className="cart-item-details">
                                        <h4>{item.title}</h4>
                                        <p className="cart-item-price">{item.price}</p>
                                        <div className="cart-item-actions">
                                            <div className="quantity-controls">
                                                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                                            </div>
                                            <button className="remove-item-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Subtotal:</span>
                            <span>Rp {cartTotal.toLocaleString('id-ID')}</span>
                        </div>
                        <p className="shipping-note">Taxes and shipping calculated at checkout.</p>
                        <button className="btn-primary checkout-btn">Checkout</button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartDrawer;
