import Quotation from '../models/Quotation.js';
import sendResponse from '../helpers/sendResponse.js';

const getQuotations = async (req, res) => {
  try {
    const quotations = await Quotation.find()
      .populate('customer')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    sendResponse(res, 200, quotations, false, 'Quotations fetched successfully');
  } catch (error) {
    console.error('Error in getQuotations:', error);
    sendResponse(res, 500, null, true, error.message);
  }
};

const getQuotation = async (req, res) => {
  try {
    const quotation = await Quotation.findById(req.params.id)
      .populate('customer')
      .populate('createdBy', 'name email');
    if (!quotation) {
      return sendResponse(res, 404, null, true, 'Quotation not found');
    }
    sendResponse(res, 200, quotation, false, 'Quotation fetched successfully');
  } catch (error) {
    console.error('Error in getQuotation:', error);
    sendResponse(res, 500, null, true, error.message);
  }
};

const createQuotation = async (req, res) => {
  try {
    const quotation = await Quotation.create({
      ...req.body,
      createdBy: req.user._id
    });
    await quotation.populate('customer');
    sendResponse(res, 201, quotation, false, 'Quotation created successfully');
  } catch (error) {
    console.error('Error in createQuotation:', error);
    sendResponse(res, 500, null, true, error.message);
  }
};

const updateQuotation = async (req, res) => {
  try {
    const quotation = await Quotation.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('customer');
    
    if (!quotation) {
      return sendResponse(res, 404, null, true, 'Quotation not found');
    }
    sendResponse(res, 200, quotation, false, 'Quotation updated successfully');
  } catch (error) {
    console.error('Error in updateQuotation:', error);
    sendResponse(res, 500, null, true, error.message);
  }
};

const deleteQuotation = async (req, res) => {
  try {
    const quotation = await Quotation.findByIdAndDelete(req.params.id);
    if (!quotation) {
      return sendResponse(res, 404, null, true, 'Quotation not found');
    }
    sendResponse(res, 200, { message: 'Quotation deleted' }, false, 'Quotation deleted successfully');
  } catch (error) {
    console.error('Error in deleteQuotation:', error);
    sendResponse(res, 500, null, true, error.message);
  }
};

export default { getQuotations, getQuotation, createQuotation, updateQuotation, deleteQuotation };