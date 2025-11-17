import React, { useEffect, useState } from 'react';
import { getQuotations, getCustomers } from '../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalQuotations: 0,
    totalCustomers: 0,
    recentQuotations: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [quotationsRes, customersRes] = await Promise.all([
        getQuotations(),
        getCustomers()
      ]);
      
      console.log('Quotations response:', quotationsRes.data);
      console.log('Customers response:', customersRes.data);
      
      // Extract arrays from nested structure
      const quotations = Array.isArray(quotationsRes.data.data) 
        ? quotationsRes.data.data 
        : Array.isArray(quotationsRes.data) 
        ? quotationsRes.data 
        : [];
        
      const customers = Array.isArray(customersRes.data.data)
        ? customersRes.data.data
        : Array.isArray(customersRes.data)
        ? customersRes.data
        : [];
      
      console.log('Processed quotations:', quotations);
      console.log('Processed customers:', customers);
      
      setStats({
        totalQuotations: quotations.length,
        totalCustomers: customers.length,
        recentQuotations: quotations.slice(0, 5)
      });
    } catch (error) {
      console.error('Error fetching data:', error);
      console.error('Error response:', error.response);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm">Total Quotations</h3>
          <p className="text-3xl font-bold">{stats.totalQuotations}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm">Total Customers</h3>
          <p className="text-3xl font-bold">{stats.totalCustomers}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm">This Month</h3>
          <p className="text-3xl font-bold">0</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Recent Quotations</h2>
        {stats.recentQuotations.length > 0 ? (
          <div className="space-y-2">
            {stats.recentQuotations.map((quote) => (
              <Link
                key={quote._id}
                to={`/quotations/${quote._id}`}
                className="block p-3 hover:bg-gray-50 rounded"
              >
                <div className="flex justify-between">
                  <span className="font-medium">{quote.quotationNumber}</span>
                  <span className="text-gray-600">
                    ${quote.total ? quote.total.toFixed(2) : '0.00'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No quotations yet. Create your first one!</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;