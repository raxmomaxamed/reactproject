import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import Store from './Redux/Store/index.js'  
import { PersistGate } from 'redux-persist/integration/react'
import { persistStore } from 'redux-persist'

const persistor = persistStore(Store)

createRoot(document.getElementById('root')).render(
<Provider store={Store}>
    <StrictMode>
    <BrowserRouter>
<persistorGates persistor={persistor}>
        <App />

</persistorGates>
    </BrowserRouter>
  </StrictMode>,
</Provider>
)
