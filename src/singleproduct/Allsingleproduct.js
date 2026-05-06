import React, { useEffect, useState } from 'react';

import { Link, useParams } from 'react-router-dom';
import Navbar from '../home/Navbar';

function AllSingleProduct() {
  const { id } = useParams();
  const [text, setText] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((element) => {
        return element.json();
      })
      .then((item) => {
        setText(item.products);
      });
  }, []);

  return (
    <div>
      <Navbar/>
      <br />
      <br />
      <br />
      <br />

      <div className="container">
        {text.map((item) => {
          return item.id == id ? (
            <div className="row" key={item.id}>
              
              <div className="col-md-6 text-center">
                <img src={item.images[0]} className="w-75" alt="" />
              </div>

              <div className="col-md-6 text-center mt-3">
                <h4 className="mb-4">Name: {item.title}</h4>
                <h5 className="mb-4">Brand: {item.brand}</h5>
                <h5 className="mb-4">Category: {item.category}</h5>
                <h5 className="mb-4">Discount: {item.discountPercentage}%</h5>
                <h5 className="mb-4">Rating: {item.rating} of 5</h5>
                <h5 className="mb-4">Stock: {item.stock}</h5>
                <h5 className="mb-4">Price: {item.price}$</h5>
                <h5 className="mb-4">id: {item.id}</h5>

                <Link to="/products" className='btn btn-dark'>Back</Link>
              </div>

            </div>
          ) : null;
        })}
      </div>
    </div>
  );
}

export default AllSingleProduct;