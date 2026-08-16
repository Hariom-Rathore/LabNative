import { toast } from 'react-hot-toast';

const toastOptions = {
  duration: 4000,
  position: 'top-right',
  style: {
    background: '#fff',
    color: '#333',
    border: '1px solid #ddd',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  },
};

export const showToast = {
  success: (message) => toast.success(message, toastOptions),
  error: (message) => toast.error(message, toastOptions),
  loading: (message) => toast.loading(message, toastOptions),
  info: (message) => toast(message, toastOptions),
};

export const showError = (error) => {
  const message = error?.response?.data?.message || error.message || 'Something went wrong';
  toast.error(message, toastOptions);
};
