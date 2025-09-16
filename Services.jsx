import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

function Services() {
  const [data, setData] = useState([]);
const navigate = useNavigate();
 const [searchkey, setSearchkey] = useState("");


  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((res)=> res.json())
    .then((json)=> setData(json))
  },[])

   const serviceDetails = (e) => {
    navigate("/Servicedetails", { state: e });
  };

   const searchHandler = (e) => {
    let search = e.target.value.toLowerCase();
    console.log(search);
    setSearchkey(search);
  };

   let filtereddata =
    searchkey !== ""
      ? data.filter((e) => e.title.toLowerCase().startsWith(searchkey))
      : data;

  return (
    <div className='container'>

       <div className="row mb-5">
        <div className="col-md-6 offset-md-3">
          <input
            type="text"
            onChange={searchHandler}
            className="form-control"
          />
        </div>
      </div>

<div className='row'>
  {filtereddata.map((e)=>(
    <div className='col-md-4 mb-3'>  
    <div className='services-card p-3 text-center '> 
    <b> {e.title}</b>
    <div className='text-center'> 
    <button onClick={() => serviceDetails(e)} className='btn btn-success'> Read More </button>
    </div> 
    </div> 
    </div> 
  ))}

</div>

    </div>
  )
}

export default Services