import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FormList from "./pages/FormList";
import FormBuilderPage from "./pages/FormBuilderPage";
import FormRenderer from "./components/FormRenderer";
import FormSubmissions from "./pages/FormSubmissions";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<FormList />} />
          <Route path="/builder" element={<FormBuilderPage />} />
          <Route path="/builder/:id" element={<FormBuilderPage />} />
          <Route path="/form/:id" element={<FormRenderer />} />
          <Route path="/submissions/:id" element={<FormSubmissions />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
