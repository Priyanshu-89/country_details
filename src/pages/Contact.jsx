import React from 'react'

const Contact = () => {
  const handleFormSubmit=(formData)=>{
    console.log(formData.entries());
    const formInputData=Object.fromEntries(formData.entries())
  }
  return (
    <section className='section-contact'>
      <h2 className="container-title">Contact Us</h2>

      <div className='contact-wrapper container'>
        <form action={handleFormSubmit}>
          <input type="text" required autoComplete='off' placeholder='Enter Your Name' name='username' />

          <input type="email" className='form-control' placeholder='Enter Your Email' name='email' required autoComplete='off' />

          <textarea name="message" className='form-control' rows={'10'} placeholder='Enter Your message' required autoComplete='off'></textarea>

          <button type='submit' className='' value={'send'}>Send</button>
        </form>
      </div>

    </section>
  )
}

export default Contact
