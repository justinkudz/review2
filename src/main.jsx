import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// #region agent log
fetch('http://127.0.0.1:7243/ingest/ddad6086-ab9e-4bbd-b347-60b25f45a75a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.jsx:7',message:'App initialization started',data:{timestamp:Date.now()},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
// #endregion

try {
  const rootElement = document.getElementById('root');
  
  // #region agent log
  fetch('http://127.0.0.1:7243/ingest/ddad6086-ab9e-4bbd-b347-60b25f45a75a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.jsx:12',message:'Root element check',data:{rootExists:!!rootElement,rootId:rootElement?.id},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
  // #endregion

  if (!rootElement) {
    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/ddad6086-ab9e-4bbd-b347-60b25f45a75a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.jsx:16',message:'ERROR: Root element not found',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    throw new Error('Root element not found');
  }

  const root = ReactDOM.createRoot(rootElement);
  
  // #region agent log
  fetch('http://127.0.0.1:7243/ingest/ddad6086-ab9e-4bbd-b347-60b25f45a75a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.jsx:22',message:'React root created, rendering App',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
  // #endregion

  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  // #region agent log
  fetch('http://127.0.0.1:7243/ingest/ddad6086-ab9e-4bbd-b347-60b25f45a75a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.jsx:30',message:'App rendered successfully',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
  // #endregion
} catch (error) {
  // #region agent log
  fetch('http://127.0.0.1:7243/ingest/ddad6086-ab9e-4bbd-b347-60b25f45a75a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.jsx:33',message:'ERROR during app initialization',data:{errorMessage:error.message,errorStack:error.stack},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'})}).catch(()=>{});
  // #endregion
  console.error('Failed to initialize app:', error);
}


