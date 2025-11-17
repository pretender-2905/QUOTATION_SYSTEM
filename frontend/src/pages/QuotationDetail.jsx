import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getQuotation, updateQuotation } from '../services/api';
import toast from 'react-hot-toast';
import { ArrowLeft, Download, Send } from 'lucide-react';

const QuotationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quotation, setQuotation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuotation();
  }, [id]);

  const fetchQuotation = async () => {
    try {
      const { data } = await getQuotation(id);
      setQuotation(data);
    } catch (error) {
      toast.error('Failed to load quotation');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (status) => {
    try {
      await updateQuotation(id, { status });
      toast.success(`Status updated to ${status}`);
      fetchQuotation();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!quotation) return <div className="text-center py-8">Quotation not found</div>;

  return (
    <div className="p-6">
      <div className="mb-6 flex justify-between items-center no-print">
        <button
          onClick={() => navigate('/quotations')}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={20} />
          <span>Back to Quotations</span>
        </button>
        
        <div className="flex space-x-2">
          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            <Download size={20} />
            <span>Print/Download</span>
          </button>
          {quotation.status === 'draft' && (
            <button
              onClick={() => updateStatus('sent')}
              className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              <Send size={20} />
              <span>Mark as Sent</span>
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-8 print-area">
        <div className="border-b pb-6 mb-6">
          <h1 className="text-3xl font-bold mb-2">QUOTATION</h1>
          <div className="text-gray-600">
            <p>Quotation #: {quotation.quotationNumber}</p>
            <p>Date: {new Date(quotation.createdAt).toLocaleDateString()}</p>
            {quotation.validUntil && (
              <p>Valid Until: {new Date(quotation.validUntil).toLocaleDateString()}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-2">From:</h3>
            <p className="text-gray-600">
              {quotation.createdBy?.name}<br />
              {quotation.createdBy?.email}
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-2">To:</h3>
            <p className="text-gray-600">
              {quotation.customer?.name}<br />
              {quotation.customer?.email}<br />
              {quotation.customer?.phone}<br />
              {quotation.customer?.company}
            </p>
          </div>
        </div>

        <table className="w-full mb-6">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-3">Description</th>
              <th className="text-right p-3">Quantity</th>
              <th className="text-right p-3">Unit Price</th>
              <th className="text-right p-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {quotation.items.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="p-3">{item.description}</td>
                <td className="text-right p-3">{item.quantity}</td>
                <td className="text-right p-3">${item.unitPrice.toFixed(2)}</td>
                <td className="text-right p-3">${item.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end mb-6">
          <div className="w-64">
            <div className="flex justify-between py-2">
              <span>Subtotal:</span>
              <span>${quotation.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Tax:</span>
              <span>${quotation.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Discount:</span>
              <span>-${quotation.discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 border-t font-bold text-lg">
              <span>Total:</span>
              <span>${quotation.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {quotation.notes && (
          <div>
            <h3 className="font-bold mb-2">Notes:</h3>
            <p className="text-gray-600">{quotation.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuotationDetail;