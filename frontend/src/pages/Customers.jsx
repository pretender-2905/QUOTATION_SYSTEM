import React, { useState } from 'react';
import CustomerList from '../components/customers/CustomerList';
import CustomerForm from '../components/customers/CustomerForm';
import { Plus, X } from 'lucide-react';

const Customers = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const handleEdit = (customer) => {
    setSelectedCustomer(customer);
    setShowForm(true);
  };

  const handleSuccess = () => {
    setShowForm(false);
    setSelectedCustomer(null);
    window.location.reload();
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Customers</h1>
        <button
          onClick={() => {
            setSelectedCustomer(null);
            setShowForm(true);
          }}
          className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          <Plus size={20} />
          <span>Add Customer</span>
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">
                {selectedCustomer ? 'Edit Customer' : 'Add Customer'}
              </h2>
              <button onClick={() => setShowForm(false)}>
                <X size={24} />
              </button>
            </div>
            <CustomerForm customer={selectedCustomer} onSuccess={handleSuccess} />
          </div>
        </div>
      )}

      <CustomerList onEdit={handleEdit} />
    </div>
  );
};

export default Customers;