// import React from 'react';
import './App.css';
import './styles.css';

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import  Home  from "./pages/Home";
// import  About  from "./pages/About";
// import  Cart  from "./pages/Cart";
// import  Contact  from "./pages/Contact";
// import Products from "./pages/Products"


// export default function App() {
//   return(
    
//       <Routes>
//         <Route path='/' element={<Home/>}></Route>
//         <Route path='/about' element={<About/>}></Route>
//         <Route path='/cart' element={<Cart/>}></Route>
//         <Route path='/contact' element={<Contact/>}></Route>
        
//         <Route path='/products' element={<Products/>}></Route>
//       </Routes>  
    
//   )
// }




// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Header from './components/header';
// import Footer from './components/footer';
// import Home from './pages/Home';
// import About from './pages/About';
// import Products from './pages/Products';
// import Cart from './pages/Cart';
// import Contact from './pages/Contact';

// function App() {
//   return (
//     <Router>
//       <Header />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/products" element={<Products />} />
//         <Route path="/cart" element={<Cart />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>

//       <Footer />
//     </Router>
//   );
// }

// export default App;\



import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/header';
import Footer from './components/footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Contact from './pages/Contact';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;