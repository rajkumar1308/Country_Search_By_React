import React from 'react'

const Contact = () => {
    const handleFormsubmit = (formdata) =>{
      const formInputData =  Object.fromEntries(formdata.entries())
    }
  return (
    <section className='section-cotact'>
       <h2 className='container-title'>
           Contact US
       </h2>
       <div className='contact-wrapper container'>
       <form action={handleFormsubmit} className=''>
           <input type="text" value='username' required autoComplete='off' placeholder='Enter You Name' />
           <input type="email" value='email' required autoComplete='off' placeholder='Enter You Email' />
           <textarea className='form-control' name="message" placeholder='Enter your Message' autoComplete='false' cols="30" rows="10"></textarea>
            <button type='submit' value='send'>Send</button>
       </form>
       </div>  
    </section>
  )
}

export default Contact
