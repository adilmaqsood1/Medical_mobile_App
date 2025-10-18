const HF_API_URL = 'https://api-inference.huggingface.co/models/facebook/blenderbot-400M-distill';

export const sendMessage = async (message: string): Promise<string> => {
  try {
    const response = await fetch(HF_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_HF_TOKEN_HERE',
      },
      body: JSON.stringify({ inputs: message }),
    });
    
    const data = await response.json();
    return data[0]?.generated_text || 'I apologize, I could not process that.';
  } catch (error) {
    console.error('Chatbot API Error:', error);
    return getMockResponse(message);
  }
};

const getMockResponse = (message: string): string => {
  const lowerMsg = message.toLowerCase();
  
  if (lowerMsg.includes('headache')) {
    return 'For headaches, ensure you stay hydrated and rest. If severe or persistent, consult a doctor.';
  } else if (lowerMsg.includes('fever')) {
    return 'Monitor your temperature. Stay hydrated and rest. Seek medical attention if fever exceeds 103°F.';
  } else {
    return 'I recommend consulting with a healthcare professional for personalized medical advice.';
  }
};
