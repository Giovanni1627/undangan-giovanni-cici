import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.js';
import Admin from './Admin.js';
import './styles.css';
createRoot(document.getElementById('root')).render(React.createElement(location.pathname.startsWith('/admin')?Admin:App));
