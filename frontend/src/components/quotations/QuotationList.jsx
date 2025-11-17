import React, { useState, useEffect } from 'react';
import { getQuotations, deleteQuotation } from '../../services/api';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Trash2, Eye, Edit } from 'lucide-react';

const QuotationList = () => {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuotations();
  }, []);

  const fetchQuotations = async () => {
    try {
      const response = await getQuotations();
      console.log('Full response:', response);
      console.log('Response data:', response.data);
      
      // Extract array from nested structure
      const quotationData = response.data.data || response.data || [];
      console.log('Quotation data:', quotationData);
      
      // Ensure it's an array
      if (Array.isArray(quotationData)) {
        setQuotations(quotationData);
      } else {
        console.error('Quotation data is not an array:', quotationData);
        setQuotations([]);
        toast.error('Invalid data format received');
      }
    } catch (error) {
      console.error('Fetch quotations error:', error);
      toast.error('Failed to load quotations');
      setQuotations([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this quotation?')) {
      try {
        await deleteQuotation(id);
        toast.success('Quotation deleted');
        fetchQuotations();
      } catch (error) {
        toast.error('Failed to delete quotation');
      }
    }
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {quotations.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No quotations found. Create your first quotation!
        </div>
      ) : (
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Quotation #
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Total
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {quotations.map((quotation) => (
              <tr key={quotation._id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Link
                    to={`/quotations/${quotation._id}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {quotation.quotationNumber}
                  </Link>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {quotation.customer?.name || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  ${quotation.total ? quotation.total.toFixed(2) : '0.00'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 rounded text-xs ${
                    quotation.status === 'accepted' ? 'bg-green-100 text-green-800' :
                    quotation.status === 'sent' ? 'bg-blue-100 text-blue-800' :
                    quotation.status === 'rejected' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {quotation.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {new Date(quotation.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex space-x-2">
                    <Link
                      to={`/quotations/${quotation._id}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Eye size={18} />
                    </Link>
                    <Link
                      to={`/quotations/edit/${quotation._id}`}
                      className="text-green-600 hover:text-green-800"
                    >
                      <Edit size={18} />
                    </Link>
                    <button
                      onClick={() => handleDelete(quotation._id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default QuotationList;