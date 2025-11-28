export const lightTheme = {
  bg: '#ffffff',
  bgSecondary: '#f8f9fa',
  text: '#333333',
  textSecondary: '#666666',
  border: '#ddd',
  borderLight: '#eee',
  button: '#007bff',
  buttonHover: '#0056b3',
  success: '#28a745',
  danger: '#dc3545',
  warning: '#6c757d',
  shadow: 'rgba(0,0,0,0.1)',
  card: '#f5f5f5',
  input: '#ffffff',
  inputBorder: '#ccc',
};

export const darkTheme = {
  bg: '#121212',
  bgSecondary: '#1e1e1e',
  text: '#f0f0f0',
  textSecondary: '#c0c0c0',
  border: '#404040',
  borderLight: '#555',
  button: '#0d6efd',
  buttonHover: '#0b5ed7',
  success: '#198754',
  danger: '#dc3545',
  warning: '#6c757d',
  shadow: 'rgba(0,0,0,0.5)',
  card: '#1e1e1e',
  input: '#2a2a2a',
  inputBorder: '#404040',
};

export type Theme = typeof lightTheme;
