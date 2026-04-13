import { Drawer, Button, InputNumber, Empty, message, Divider } from 'antd';
import { DeleteOutlined, ShoppingOutlined } from '@ant-design/icons';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateCartItem, clearCart } from '../redux/slices/cartSlice';
import './Cart.css';

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [open, setOpen] = useState(false);

  // Calculate cart totals
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);


  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    message.success('Item removed from cart');
  };

  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateCartItem({ id, quantity }));
  };

  const handleCheckout = () => {
    dispatch(clearCart());
    message.success('Order placed successfully!');
    setOpen(false);
  };

  return (
    <>
      <Drawer
        title="Shopping Cart"
        placement="right"
        onClose={() => setOpen(false)}
        open={open}
        width={400}
        className="cart-drawer"
      >
        {cartItems.length === 0 ? (
          <Empty description="Your cart is empty" style={{ marginTop: 50 }} />
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item animate-in">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <p className="price">${item.price.toFixed(2)}</p>
                    <div className="quantity-control">
                      <InputNumber
                        min={1}
                        value={item.quantity}
                        onChange={(value) => handleUpdateQuantity(item.id, value)}
                        style={{ width: 60 }}
                      />
                      <Button
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleRemove(item.id)}
                        size="small"
                      />
                    </div>
                    <p className="subtotal">
                      Subtotal: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Divider />

            <div className="cart-summary">
              <div className="total-row">
                <span>Total:</span>
                <span className="total-amount">${cartTotal.toFixed(2)}</span>
              </div>
              <Button
                type="primary"
                size="large"
                block
                onClick={handleCheckout}
                className="checkout-btn"
              >
                Proceed to Checkout
              </Button>
              <Button
                block
                onClick={() => setOpen(false)}
                style={{ marginTop: 10 }}
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        )}
      </Drawer>

      <div
        className="cart-fab"
        onClick={() => setOpen(true)}
      >
        <ShoppingOutlined style={{ fontSize: 24 }} />
      </div>
    </>
  );
};

export default Cart;
