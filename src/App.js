import React from 'react';
import Navbar from "./home/Navbar";
import Header from "./home/Header";
import About from "./home/About";
import Device from "./home/Device";
import Age from "./home/Age";
import Download from "./home/Download";
import Apped from "./home/Apped";
import Footer from "./home/Footer";
import Cart from './Cart';

function App() {
  const person = [
    { id: 1, firstName: "hanin", lastName: "hamed", color: "green" },
    { id: 2, firstName: "rana", lastName: "sobhi", color: "red" },
    { id: 3, firstName: "haneen", lastName: "mahmoud", color: "blue" },
    { id: 4, firstName: "lujain", lastName: "ahmed", color: "gold" },
    { id: 5, firstName: "weam", lastName: "samy", color: "yellow" },
    { id: 6, firstName: "hend", lastName: "abdelaziz", color: "yellow" }
  ];
  return (
    <div>

      <Navbar/>
      <Header/>
      <About/>
      <Device/>
      <Age/>
      <Download/>
      <Apped/>
      <Footer/>
      <Cart allData={person}/>
      


    </div>
  )
}

export default App;