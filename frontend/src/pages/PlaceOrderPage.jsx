import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { clearCart } from '../redux/slices/cartSlice';
import DemoPayment from '../components/DemoPayment';

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { cartItems, shippingAddress } = useSelector((state) => state.cart);

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!shippingAddress.street) {
      navigate('/shipping');
    }
  }, [shippingAddress, navigate]);

  // Calculate prices
  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingPrice = itemsPrice > 1000 ? 0 : 100;
  const taxPrice = Number((0.18 * itemsPrice).toFixed(2)); // 18% GST
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const createOrderHandler = async () => {
    try {
      setLoading(true);
      const { data } = await api.post('/orders', {
        orderItems: cartItems,
        shippingAddress,
        paymentMethod: 'Demo Payment',
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
      });
      setOrder(data);
      setLoading(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create order');
      setLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    dispatch(clearCart());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8 gradient-text">Review Your Order</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
            <p>{shippingAddress.street}</p>
            <p>{shippingAddress.city}, {shippingAddress.state}</p>
            <p>{shippingAddress.zipCode}, {shippingAddress.country}</p>
          </div>

          {/* Order Items */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Order Items</h2>
            {cartItems.map((item) => (
              <div key={item._id} className="flex items-center gap-4 mb-4 pb-4 border-b last:border-b-0">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-gray-600">
                    {item.quantity} x ₹{item.price} = ₹{(item.quantity * item.price).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span>Items:</span>
              <span>₹{itemsPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>₹{shippingPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (GST 18%):</span>
              <span>₹{taxPrice.toFixed(2)}</span>
            </div>
          </div>
          <div className="border-t pt-4 mb-6">
            <div className="flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span className="gradient-text">₹{totalPrice.toFixed(2)}</span>
            </div>
          </div>

          {!order ? (
            <button
              onClick={createOrderHandler}
              disabled={loading || cartItems.length === 0}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-8 rounded-xl text-lg font-bold hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Order...' : 'Place Order'}
            </button>
          ) : (
            <DemoPayment
              order={order}
              onSuccess={handlePaymentSuccess}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderPage;
