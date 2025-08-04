
import React, { useState } from 'react';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Spinner from '../ui/Spinner';
import { getAiCareAdvice } from '../../services/geminiService';

const AiCareAssistant: React.FC = () => {
  const [symptoms, setSymptoms] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setIsLoading(true);
    setResponse('');
    setError('');

    try {
      const advice = await getAiCareAdvice(symptoms);
      setResponse(advice);
    } catch (err) {
      setError('Failed to get advice. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="mt-8">
      <div className="p-6">
        <h3 className="text-xl font-semibold text-primary-dark mb-2">AI Care Assistant</h3>
        <p className="text-sm text-gray-600 mb-4">
          Have a question? Describe your symptoms to get general health information.
          This is not a substitute for professional medical advice.
        </p>
        <form onSubmit={handleAsk}>
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              type="text"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="e.g., 'sore throat and headache'"
              className="flex-grow"
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !symptoms.trim()} className="w-full sm:w-auto">
              {isLoading ? <Spinner size="sm" /> : 'Ask AI'}
            </Button>
          </div>
        </form>
        
        {error && <p className="mt-4 text-sm text-danger">{error}</p>}
        
        {response && (
          <div className="mt-6 p-4 bg-light rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{response}</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default AiCareAssistant;
