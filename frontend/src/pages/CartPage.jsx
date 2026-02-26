import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCart, updateCartQuantity } from '../redux/slices/cartSlice';
import { FiTrash2 } from 'react-icons/fi';

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateCartQuantity({ id, quantity }));
  };

  const handleCheckout = () => {
    navigate('/login?redirect=/shipping');
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Link to="/" className="text-primary hover:underline">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {cartItems.map((item) => (
            <div key={item._id} className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-md mb-4">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />
              <div className="flex-1">
                <Link to={`/product/${item._id}`} className="text-lg font-semibold hover:text-primary">
                  {item.name}
                </Link>
                <p className="text-gray-600">${item.price}</p>
              </div>
              <select
                value={item.quantity}
                onChange={(e) => handleUpdateQuantity(item._id, Number(e.target.value))}
                className="px-3 py-2 border rounded"
              >
                {[...Array(Math.min(item.countInStock, 10)).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>{x + 1}</option>
                ))}
              </select>
              <button
                onClick={() => handleRemove(item._id)}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 className="text-xl" />
              </button>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span>Items ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>
          <div className="border-t pt-4 mb-4">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>
          <button
            onClick={handleCheckout}
            className="w-full bg-primary text-white py-3 rounded-lg hover:bg-blue-600 transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
