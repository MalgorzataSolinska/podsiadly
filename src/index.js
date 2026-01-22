import React from 'react';
import { createRoot } from 'react-dom/client'; // <- tak jak w React 18
import App from './App.jsx';
import './index.css';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);
