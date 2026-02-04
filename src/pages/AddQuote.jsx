import React from 'react';
import { useNavigate } from 'react-router-dom';
import AddQuoteForm from '../components/AddQuoteForm';
import { addQuote } from '../api/quoteService';

const AddQuote = () => {
  const navigate = useNavigate();// Hook for navigation
  const handleAddQuote = async (newQuote) => {
    try {
      await addQuote(newQuote); 
      alert('Quote added successfully!'); 
      navigate('/'); // Redirect to Home 
    } catch (error) {
      alert('Failed to add quote.'); 
    }
  };

  return (
    <div className="add-quote-page">
      [cite_start]<AddQuoteForm onAdd={handleAddQuote} /> 
    </div>
  );
};

export default AddQuote;