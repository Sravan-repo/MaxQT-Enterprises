import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserLayout from "./components/Layout/UserLayout";
import Home from "./pages/Home";
// import { Toaster } from "sonner";
import About from "./pages/About";
import CorrugatedFastener from "./pages/CorrugatedFastener";
// Redux store 
// import { Provider } from "react-redux";
// import store from "./redux/store";
import Products from "./pages/Products";
import CoilNails from "./pages/CoilNails";
import Staplers from "./pages/Staplers";
import FramingNailer from "./pages/FramingNailer";
import CoilNailer from "./pages/CoilNailer"
import Staples from "./pages/StapleSpecs";
import Contact from "./pages/Contact";

const App = () => {
  return (
    // <Provider store={store}>
    <BrowserRouter>
      {/* <Toaster position="top-right" /> */}
      <Routes>
        <Route path="/" element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} /> 
          <Route path="products/CoilNails" element={<CoilNails />} /> 
          <Route path="products/Staplers" element={<Staplers/>} />
          <Route path="products/FramingNailer" element={<FramingNailer />} />
          <Route path="products/CoilNailer" element={<CoilNailer />} />
          <Route path="products/CorrugatedFastener" element={<CorrugatedFastener />} />
          <Route path="products/StaplesSpecs" element={<Staples />} />
          <Route path="contact" element={<Contact />} /> 
        </Route>
      </Routes>
    </BrowserRouter>
    // </Provider>
  );
};

export default App;
