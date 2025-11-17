import React, { useState, useEffect } from 'react';
import { createCustomer, updateCustomer } from '../../services/api';
import toast from 'react-hot-toast';

const CustomerForm = ({ customer, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    company: ''
  });

  useEffect(() => {
    if (customer) {
      setFormData(customer);
    }
  }, [customer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (customer) {
        await updateCustomer(customer._id, formData);
        toast.success('Customer updated!');
      } else {
        await createCustomer(formData);
        toast.success('Customer created!');
      }
      onSuccess();
    } catch (error) {
      toast.error('Failed to save customer');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block mb-2 font-medium">Name</label>
        <input
          type="text"
          className="w-full px-3 py-2 border rounded"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Email</label>
        <input
          type="email"
          className="w-full px-3 py-2 border rounded"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Phone</label>
        <input
          type="tel"
          className="w-full px-3 py-2 border rounded"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          required
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Company</label>
        <input
          type="text"
          className="w-full px-3 py-2 border rounded"
          value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Address</label>
        <textarea
          className="w-full px-3 py-2 border rounded"
          rows="3"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
      >
        {customer ? 'Update Customer' : 'Create Customer'}
      </button>
    </form>
  );
};

export default CustomerForm;