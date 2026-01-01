import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom"
import { Provider } from "react-redux"
import  createStore from "./Store/create-store.js"
import AuthProvider from './Components/AuthProvider'

const store = createStore()
store.subscribe(()=>{
  console.log("store updated", store.getState())
})

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Provider store={store}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </Provider>
  </BrowserRouter>
)
