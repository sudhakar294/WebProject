import React from 'react'
import Img1 from './assets/img1.jfif'
function About() {
  return (
    <div className='container'>
        <div className='row'> 
        <div className='col-md-6'> 
          <img className='about-img' src={Img1} alt="no img"/>
        </div>
        <div className='col-md-6'> 

          <h2> About Ecommerce </h2>
          <div>
            <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam eum tempora repudiandae harum numquam placeat nesciunt laboriosam! Sequi, exercitationem odit. Libero ex temporibus recusandae nobis accusamus. Aspernatur quisquam in sit veritatis quam voluptas aut architecto deleniti sunt enim, beatae, at fugiat modi nostrum distinctio dicta molestias! Minima reprehenderit tenetur officiis?</p>
            <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, eius. Eveniet temporibus, repudiandae perferendis veritatis tempora debitis fuga fugiat sed.</p>
          </div>
        </div>
        </div>
    </div>
  )
}

export default About