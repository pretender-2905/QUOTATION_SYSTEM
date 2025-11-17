import React, { useState } from 'react';
import QuotationList from '../components/quotations/QuotationList';
import QuotationForm from '../components/quotations/QuotationForm';
import { Plus, X } from 'lucide-react';

const Quotations = () => {
  const [showForm, setShowForm] = useState(false);

  const handleSuccess = () => {
    setShowForm(false);
    window.location.reload();
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Quotations</h1>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          <Plus size={20} />
          <span>Create Quotation</span>
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl m-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Create Quotation</h2>
              <button onClick={() => setShowForm(false)}>
                <X size={24} />
              </button>
            </div>
            <QuotationForm onSuccess={handleSuccess} />
          </div>
        </div>
      )}

      <QuotationList />
    </div>
  );
};

export default Quotations;