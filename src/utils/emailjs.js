import emailjs from 'emailjs-com';

// Initialize EmailJS with your public key
// Sign up at https://www.emailjs.com/ to get your credentials
const SERVICE_ID = 'service_uehxela'; // Replace with your EmailJS Service ID
const TEMPLATE_ID = 'template_ownr3gj'; // Replace with your EmailJS Template ID
const PUBLIC_KEY = 'jzFTBh1C5XsYbw7ij'; // Replace with your EmailJS Public Key

export const initEmailJS = () => {
  emailjs.init(PUBLIC_KEY);
};

export const sendSignUpEmail = async (userEmail) => {
  try {
    const templateParams = {
      to_email: userEmail,
      subject: 'Welcome to NETFLEX',
      message: 'Thank you for signing up! Welcome to NETFLEX. Enjoy unlimited films, series and more.',
      user_email: userEmail,
    };

    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams
    );

    return { success: true, message: 'Email sent successfully!' };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, message: 'Failed to send email. Please try again.' };
  }
};

export const sendSignInConfirmation = async (userEmail) => {
  try {
    const templateParams = {
      to_email: userEmail,
      subject: 'Sign In Confirmation',
      message: 'You have successfully signed in to your NETFLEX account.',
      user_email: userEmail,
    };

    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams
    );

    return { success: true, message: 'Confirmation email sent!' };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, message: 'Failed to send confirmation email.' };
  }
};
