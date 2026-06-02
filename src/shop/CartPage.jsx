import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader'; // adjust path as needed
import { Link } from 'react-router-dom';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedCartItems = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(storedCartItems);
  }, []);

  const calculateTotalPrice = (item) => item.price * item.quantity;

  const handleIncrease = (item) => {
    item.quantity += 1;
    setCartItems([...cartItems]);
    localStorage.setItem('cart', JSON.stringify(cartItems));
  };

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      item.quantity -= 1;
      setCartItems([...cartItems]);
      localStorage.setItem('cart', JSON.stringify(cartItems));
    }
  };

  const handleRemoveItem = (item) => {
    const updateCartItems = cartItems.filter(cartItem => cartItem.id !== item.id);
    setCartItems(updateCartItems);
    updateLocalStorage(updateCartItems);
  };

  const updateLocalStorage = (cart) => {
    localStorage.setItem('cart', JSON.stringify(cart));
  };

  const cartSubtotal = cartItems.reduce((total, item) => {
    return total + calculateTotalPrice(item);
  }, 0);

  const orderTotal = cartSubtotal;

  return (
    <div>
      <PageHeader title={"Shop Cart"} curPage={"Cart"} />
      <div className='shop-cart padding-tb'>
        <div className="container">
            <div className="section-wrapper">
                <div className='cart-top'>
                 <table>
                    <thead>
                        <tr>
                            <th className='cat-product'>Product</th>
                            <th className='cat-Price'>Price</th>
                            <th className='cat-Quntity'>Quntity</th>
                            <th className='cat-Total'>Total</th>
                            <th className='cat-Edit'>Edit</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            cartItems.map((item,indx) => (
                                <tr key={indx}>
                                    <td className=' product-item cat-product'>
                                        <div className='p-thumb'>
                                       <Link to="/shop"><img src={item.img} alt=""/> </Link>
                                    </div>
                                    <div className='p-content'>
                                        <Link to="/shop">
                                        {
                                            item.name
                                        }
                                        </Link>

                                    </div>
                                    </td>
                                    <td className='cat-Price'>{
                                    item.price
                                    }

                                    </td>
                                    <td className='cat-Quntity'>
                                        <div className='cart-plus-minus'>
                                            <div className='dec qtybutton'>-</div>
                                          <input type="text" className='cart-plus-minus-box ' name="qtybutton" value={item.quntity}/>
                                          
                                        </div>

                                    </td>
                                    </tr>
                            ))
                        }
                        
                    </tbody>
                 </table>
                </div>
            </div>
        </div>

      </div>
      {/* Render cart items here */}
    </div>
  );
};

export default CartPage;
