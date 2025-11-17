import React, { useState, useEffect } from 'react';
import { getCustomers, createQuotation, updateQuotation } from '../../services/api';
import toast from 'react-hot-toast';

const QuotationForm = ({ quotation, onSuccess }) => {
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({
    customer: '',
    items: [{ description: '', quantity: 1, unitPrice: 0, total: 0 }],
    subtotal: 0,
    tax: 0,
    discount: 0,
    total: 0,
    notes: '',
    validUntil: ''
  });

  useEffect(() => {
    fetchCustomers();
    if (quotation) {
      setFormData(quotation);
    }
  }, [quotation]);

  const fetchCustomers = async () => {
    try {
      const { data } = await getCustomers();
      setCustomers(data);
    } catch (error) {
      toast.error('Failed to load customers');
    }
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { description: '', quantity: 1, unitPrice: 0, total: 0 }]
    });
  };

  const updateItem = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    
    if (field === 'quantity' || field === 'unitPrice') {
      newItems[index].total = newItems[index].quantity * newItems[index].unitPrice;
    }
    
    const subtotal = newItems.reduce((sum, item) => sum + item.total, 0);
    const total = subtotal + formData.tax - formData.discount;
    
    setFormData({ ...formData, items: newItems, subtotal, total });
  };

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (quotation) {
        await updateQuotation(quotation._id, formData);
        toast.success('Quotation updated!');
      } else {
        await createQuotation(formData);
        toast.success('Quotation created!');
      }
      onSuccess();
    } catch (error) {
      toast.error('Failed to save quotation');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block mb-2 font-medium">Customer</label>
        <select
          className="w-full px-3 py-2 border rounded"
          value={formData.customer}
          onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
          required
        >
          <option value="">Select Customer</option>
          {customers.map((customer) => (
            <option key={customer._id} value={customer._id}>
              {customer.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="font-bold mb-2">Items</h3>
        {formData.items.map((item, index) => (
          <div key={index} className="grid grid-cols-12 gap-2 mb-2">
            <input
              className="col-span-5 px-3 py-2 border rounded"
              placeholder="Description"
              value={item.description}
              onChange={(e) => updateItem(index, 'description', e.target.value)}
              required
            />
            <input
              type="number"
              className="col-span-2 px-3 py-2 border rounded"
              placeholder="Qty"
              value={item.quantity}
              onChange={(e) => updateItem(index, 'quantity', Number(e.target.value))}
              required
            />
            <input
              type="number"
              className="col-span-2 px-3 py-2 border rounded"
              placeholder="Price"
              value={item.unitPrice}
              onChange={(e) => updateItem(index, 'unitPrice', Number(e.target.value))}
              required
            />
            <input
              type="number"
              className="col-span-2 px-3 py-2 border rounded bg-gray-100"
              value={item.total}
              readOnly
            />
            <button
              type="button"
              className="col-span-1 text-red-500"
              onClick={() => removeItem(index)}
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          className="text-blue-500 mt-2"
          onClick={addItem}
        >
          + Add Item
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block mb-2">Tax</label>
          <input
            type="number"
            className="w-full px-3 py-2 border rounded"
            value={formData.tax}
            onChange={(e) => setFormData({ ...formData, tax: Number(e.target.value) })}
          />
        </div>
        <div>
          <label className="block mb-2">Discount</label>
          <input
            type="number"
            className="w-full px-3 py-2 border rounded"
            value={formData.discount}
            onChange={(e) => setFormData({ ...formData, discount: Number(e.target.value) })}
          />
        </div>
      </div>

      <div>
        <label className="block mb-2">Total: ${formData.total.toFixed(2)}</label>
      </div>

      <div>
        <label className="block mb-2">Notes</label>
        <textarea
          className="w-full px-3 py-2 border rounded"
          rows="3"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
        />
      </div>

      <div>
        <label className="block mb-2">Valid Until</label>
        <input
          type="date"
          className="w-full px-3 py-2 border rounded"
          value={formData.validUntil ? formData.validUntil.split('T')[0] : ''}
          onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
      >
        {quotation ? 'Update Quotation' : 'Create Quotation'}
      </button>
    </form>
  );
};

export default QuotationForm;