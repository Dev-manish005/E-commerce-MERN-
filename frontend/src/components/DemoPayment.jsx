import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { gsap } from 'gsap';
import { FiCheckCircle, FiCreditCard } from 'react-icons/fi';

const DemoPayment = ({ order, onSuccess }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleDemoPayment = async () => {
    setLoading(true);

    // Simulate payment processing delay
    setTimeout(async () => {
      try {
        const { data } = await api.put(`/orders/${order._id}/pay`);

        // Show success animation
        setShowSuccess(true);
        gsap.from('.success-icon', {
          scale: 0,
          rotation: 180,
          duration: 0.5,
          ease: 'back.out(1.7)',
        });

        // Wait for animation then redirect
        setTimeout(() => {
          toast.success('Payment successful!');
          if (onSuccess) onSuccess(data);
          navigate(`/order/${order._id}`);
        }, 2000);
      } catch (error) {
        toast.error('Payment failed. Please try again.');
        setLoading(false);
      }
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="text-center py-8">
        <FiCheckCircle className="success-icon text-green-500 text-8xl mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h3>
        <p className="text-gray-600">Redirecting to your order...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border-2 border-blue-200">
        <div className="flex items-center gap-3 mb-4">
          <FiCreditCard className="text-3xl text-blue-600" />
          <div>
            <h3 className="font-bold text-lg">Demo Payment Mode</h3>
            <p className="text-sm text-gray-600">This is a demonstration - No real payment required</p>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg mb-4">
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Order Amount:</span>
            <span className="font-bold text-xl gradient-text">₹{order.totalPrice.toFixed(2)}</span>
          </div>
          <div className="text-sm text-gray-500">
            <p>✓ No credit card needed</p>
            <p>✓ Instant approval</p>
            <p>✓ Perfect for demonstration</p>
          </div>
        </div>
      </div>

      <button
        onClick={handleDemoPayment}
        disabled={loading}
        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-8 rounded-xl text-lg font-bold hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
            Processing Payment...
          </>
        ) : (
          <>
            <FiCheckCircle className="text-2xl" />
            Complete Demo Payment
          </>
        )}
      </button>

      <p className="text-center text-sm text-gray-500">
        🎓 College Project Demo - Click button to simulate successful payment
      </p>
    </div>
  );
};

export default DemoPayment;
