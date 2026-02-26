import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { FiStar, FiShoppingCart, FiHeart } from 'react-icons/fi';
import { gsap } from 'gsap';

const ProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const imageRef = useRef(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product) {
      // Animate product image
      gsap.from(imageRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      // Animate product details
      gsap.from(detailsRef.current.children, {
        x: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
      });
    }
  }, [product]);

  const fetchProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (error) {
      toast.error('Product not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    dispatch(addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      countInStock: product.countInStock,
      quantity,
    }));
    
    // Success animation
    gsap.to('.add-to-cart-btn', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        toast.success('Product added to cart');
      }
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary"></div>
          <FiShoppingCart className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-primary text-2xl" />
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Product Image */}
        <div ref={imageRef} className="relative">
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow duration-300" 
          />
          <button className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-red-50 transition-all duration-300 transform hover:scale-110">
            <FiHeart className="text-2xl text-red-500" />
          </button>
        </div>

        {/* Product Details */}
        <div ref={detailsRef}>
          <h1 className="text-4xl font-bold mb-4 gradient-text">{product.name}</h1>
          
          <div className="flex items-center mb-6">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={`text-xl ${
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="ml-3 text-gray-600">
              {product.rating} ({product.numReviews} reviews)
            </span>
          </div>

          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-4 rounded-xl mb-6 shadow-lg">
            <p className="text-5xl font-bold">${product.price}</p>
          </div>

          <p className="text-gray-700 text-lg mb-6 leading-relaxed">{product.description}</p>

          <div className="space-y-4 mb-8">
            <div className="flex items-center">
              <span className="font-semibold text-gray-700 w-32">Category:</span>
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full">{product.category}</span>
            </div>
            <div className="flex items-center">
              <span className="font-semibold text-gray-700 w-32">Brand:</span>
              <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full">{product.brand}</span>
            </div>
            <div className="flex items-center">
              <span className="font-semibold text-gray-700 w-32">Availability:</span>
              {product.countInStock > 0 ? (
                <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
                  In Stock ({product.countInStock} available)
                </span>
              ) : (
                <span className="bg-red-100 text-red-800 px-4 py-2 rounded-full font-semibold">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          {product.countInStock > 0 && (
            <div className="flex items-center gap-6 mb-8">
              <label className="font-semibold text-lg">Quantity:</label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="px-6 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-lg"
              >
                {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>{x + 1}</option>
                ))}
              </select>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={product.countInStock === 0}
            className="add-to-cart-btn w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-8 rounded-xl text-lg font-bold hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed shadow-xl disabled:transform-none"
          >
            <FiShoppingCart className="inline mr-2 text-2xl" />
            {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
