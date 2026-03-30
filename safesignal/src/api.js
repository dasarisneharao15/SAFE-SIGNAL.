// api.js
import axios from 'axios';

// Check phone number
export const checkPhoneNumber = async (number, country) => {
  try {
    const response = await axios.post('YOUR_PHONE_API_ENDPOINT', {
      number,
      country
    }, {
      headers: {
        'Authorization': 'Bearer YOUR_API_KEY'
      }
    });
    return response.data; // { isScam: true/false, details: "..." }
  } catch (error) {
    console.error(error);
    return { isScam: false, details: 'API error' };
  }
};

// Check email
export const checkEmail = async (email) => {
  try {
    const response = await axios.post('YOUR_EMAIL_API_ENDPOINT', {
      email
    }, {
      headers: {
        'Authorization': 'Bearer YOUR_API_KEY'
      }
    });
    return response.data; // { isScam: true/false, details: "..." }
  } catch (error) {
    console.error(error);
    return { isScam: false, details: 'API error' };
  }
};