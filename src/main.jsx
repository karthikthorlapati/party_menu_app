import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import App from './App.jsx'
import { setStorageItem, getStorageItem, removeStorageItem } from './hooks/useLocalStorage.js';
import './styles/variables.css'
import './styles/global.css'
setStorageItem('test_key', { hello: 'world' });
console.log(getStorageItem('test_key')); // { hello: 'world' }
removeStorageItem('test_key');
console.log(getStorageItem('test_key', 'default')); // 'default'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    
  </StrictMode>,
)
