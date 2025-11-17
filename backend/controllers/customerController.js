import Customer from '../models/Customer.js';
import sendResponse from '../helpers/sendResponse.js';

// In customerController.js
const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    // Send array directly, not wrapped in data
    res.status(200).json({
      success: true,
      message: 'Customers fetched successfully',
      data: customers  // ← This is already the array
    });
  } catch (error) {
    console.error('Error in getCustomers:', error);
    res.status(500).json({
      success: false,
      message: error.message,
      data: null
    });
  }
};


const getCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return sendResponse(res, 404, null, true, 'Customer not found');
    }
    sendResponse(res, 200, customer, false, 'Customer fetched successfully');
  } catch (error) {
    console.error('Error in getCustomer:', error);
    sendResponse(res, 500, null, true, error.message);
  }
};

const createCustomer = async (req, res) => {
  try {
    const customer = await Customer.create({
      ...req.body,
      createdBy: req.user._id
    });
    sendResponse(res, 201, customer, false, 'Customer created successfully');
  } catch (error) {
    console.error('Error in createCustomer:', error);
    sendResponse(res, 500, null, true, error.message);
  }
};

const updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!customer) {
      return sendResponse(res, 404, null, true, 'Customer not found');
    }
    sendResponse(res, 200, customer, false, 'Customer updated successfully');
  } catch (error) {
    console.error('Error in updateCustomer:', error);
    sendResponse(res, 500, null, true, error.message);
  }
};

const deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) {
      return sendResponse(res, 404, null, true, 'Customer not found');
    }
    sendResponse(res, 200, { message: 'Customer deleted' }, false, 'Customer deleted successfully');
  } catch (error) {
    console.error('Error in deleteCustomer:', error);
    sendResponse(res, 500, null, true, error.message);
  }
};

export default { getCustomers, getCustomer, createCustomer, updateCustomer, deleteCustomer };