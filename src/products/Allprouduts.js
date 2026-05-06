
import Navbar from '../home/Navbar';
import React, { useEffect, useState } from "react";
import { Link  } from "react-router-dom";

function Allprouduts() {
    const [text, setText] = useState([]);
    const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((element) => {
        return element.json();
      })
      .then((item) => {
        setText(item.products);
      });
  }, []);

  const getValue = (event) => {
    setSearch(event.target.value);
  }


  return (
    <div>
        <Navbar/>

        <br/>
        <br/>
        <br/>
        <br/>
        <div className="container">
        <div className="row">
          <div className="col-md-10 m-auto">
            <input onChange={getValue}className="form-control" placeholder="Search..."/>
          </div>

          {text.map((item) => {
            return search === "" ? (
              <div className="col-md-4 text-center mb-5" key={item.id}>
                
                <img src={item.images[0]} className="w-100"  />
                <h4>{item.title}</h4>
                <h5>{item.brand}</h5>
                <h5>{item.price}$</h5>
                <h5>{item.id}</h5>
                <Link to={`/singleproduct/${item.id}`} className="btn btn-dark">Details</Link>

              </div>
            ) : item.id.toString() == search?(
              <div className="col-md-4 text-center mb-5" key={item.id}>

                <img src={item.images[0]} className="w-100" alt="" />
                <h4>{item.title}</h4>
                <h5>{item.brand}</h5>
                <h5>{item.price}$</h5>
                <h5>{item.id}</h5>
                <Link to={`/singleproduct/${item.id}`} className="btn btn-dark">Details</Link>

              </div>
            ) : item.title.toUpperCase().includes(search.toUpperCase())?(
              <div className="col-md-4 text-center mb-5" key={item.id}>

                <img src={item.images[0]} className="w-100" alt="" />
                <h4>{item.title}</h4>
                <h5>{item.brand}</h5>
                <h5>{item.price}$</h5>
                <h5>{item.id}</h5>
                <Link to={`/singleproduct/${item.id}`} className="btn btn-dark">Details</Link>

              </div>
            ) : null;
          })}
        </div>
      </div>



    </div>
  )
}

export default Allprouduts