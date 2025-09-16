import React from 'react'

function Contact() {
  return (
    <>
    <div className='container'>
      <div className='row'> 
        <div className='col-md-6'> 
          <h2> Our Address</h2>
          <div>
            <h3> #100, Ecommerce Building</h3>
            <h3> Opp Kalamandir </h3>
            <h3>  Marathahalli </h3>
            <h3> Banglore- 5600037 </h3>
            <h3> Mob: 9090909090</h3>
          </div>
        </div>
        <div className='col-md-6'> 
          <h2 className='pl-5'> Get In Touch </h2>
          <div className='px-5'>
            <form>
              <div className='form-group'> 
              <label> Name </label>
              <input type="text" className='form-control'/>
              </div>
              <div className='form-group'> 
              <label> Mobile </label>
              <input type="text" className='form-control'/>
              </div>
              <div className='form-group'> 
              <label> Email </label>
              <input type="email" className='form-control'/>
              </div>
              <div className='form-group'> 
              <label> City </label>
             <select className='form-control'>
              <option> Select City </option>
              <option> Banglore </option>
              <option> Hyderabad </option>
              <option> Chennai </option>
              <option> Pune </option>
             </select>
              </div>
              <div className='text-center'>
                <button className='btn btn-success'> Submit </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div className='mt-5'> 
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.1739835709595!2d77.69861387381006!3d12.960716315119436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1307cc1acbf5%3A0x2f887c16dbb196fd!2sMindX%20Solutions!5e0!3m2!1sen!2sin!4v1752637442419!5m2!1sen!2sin" width="100%" height="450"  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
    </>
  )
}

export default Contact