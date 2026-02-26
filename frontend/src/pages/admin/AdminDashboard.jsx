import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { FiUsers, FiShoppingBag, FiPackage, FiDollarSign } from 'react-icons/fi';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [usersRes, productsRes, ordersRes] = await Promise.all([
        api.get('/users/stats'),
        api.get('/products'),
        api.get('/orders'),
      ]);

      const revenue = ordersRes.data.reduce((acc, order) => {
        return order.isPaid ? acc + order.totalPrice : acc;
      }, 0);

      setStats({
        totalUsers: usersRes.data.totalUsers,
        totalProducts: productsRes.data.total,
        totalOrders: ordersRes.data.length,
        totalRevenue: revenue,
      });
    } catch (error) {
      console.error('Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: FiUsers,
      color: 'bg-blue-500',
      link: '/admin/users',
    },
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: FiShoppingBag,
      color: 'bg-green-500',
      link: '/admin/products',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: FiPackage,
      color: 'bg-yellow-500',
      link: '/admin/orders',
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toFixed(2)}`,
      icon: FiDollarSign,
      color: 'bg-purple-500',
      link: '/admin/orders',
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card) => (
          <Link
            key={card.title}
            to={card.link}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-1">{card.title}</p>
                <p className="text-2xl font-bold">{card.value}</p>
              </div>
              <div className={`${card.color} text-white p-3 rounded-full`}>
                <card.icon className="text-2xl" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/admin/products"
              className="block w-full bg-primary text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition text-center"
            >
              Manage Products
            </Link>
            <Link
              to="/admin/orders"
              className="block w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition text-center"
            >
              Manage Orders
            </Link>
            <Link
              to="/admin/users"
              className="block w-full bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition text-center"
            >
              Manage Users
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <p className="text-gray-500">Activity log will appear here</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
