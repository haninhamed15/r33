import React from 'react';
import Navbar from '../home/Navbar';


function AllPrivacy() {

  const getClick = () => {
    console.log("123");
  };

  const Change = (event) => {
    console.log(event.target.value);
  };

  const Submit = (event) => {
    event.preventDefault();
    console.log("123");
  };

  return (
    <div>
      <Navbar/>

      <br/>
     <br/>
     <br/>
      <br/>

   
      <button onClick={getClick}>Click</button>

     <br/>
     <br/>

     
      <input type="text" onChange={Change} />

     <br/>
     <br/>

    
      <form onSubmit={Submit}>
        <input type="submit" value="Submit" />
      </form>

    </div>
  );
}

export default AllPrivacy;