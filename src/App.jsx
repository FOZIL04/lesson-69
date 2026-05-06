import axios from 'axios'
// import React, { useState } from 'react'

const App = () => {
  const [form, setForm] = useState({ firstname: "", lastname: "", message: "" })
  const token = "8773534745:AAHEVNdH6P6CNE3tbrDLjTxt41H-Dhh9aU0"
  const id = 7361761457
  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }
  const resetForm = () => {
    setForm({
      firstname: "",
      lastname: "",
      message: ""
    });
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(form)
    axios.post(url, {
      chat_id: id,
      text: `${from.lastname} \n${form.firstname} \n${from.message}`
    }).then(res=>{
      resetForm()
    }).catch(err=>{
      console.log(err)
    })
      
   
  }
  return (
    <div className='flex items-center justify-center h-screen'>
      <form action="#" className=' shadow max-w-100 w-full p-6 rounded-[5px]'>
        <div className='flex flex-col gap-3 mb-4'>
          <label htmlFor="">Firstname</label>
          <input onChange={handleChange} name='firstname' value={form.firstname} className='outline-green-400 border border-blue-600 rounded-[5px] py-2 px-3 ' type="text" placeholder='Enter your firstname' />
        </div>
        <div className='flex flex-col gap-3 mb-4'>
          <label htmlFor="">Lastname</label>
          <input onChange={handleChange} name='lastname' value={form.lastname} className='outline-green-400 border border-blue-600 rounded-[5px] py-2 px-3' type="text" placeholder='Enter your firstname' />
        </div>
        <div className='flex flex-col gap-3 mb-4'>
          <label htmlFor="">Message</label>
          <textarea onChange={handleChange} name="message" value={form.message} placeholder='Enter your message' className='outline-green-400 border border-blue-600 rounded-[5px] py-2 px-3' id=""></textarea>
        </div>
        <button onClick={handleSubmit} className='bg-blue-600 text-white py-1.75 px-3 cursor-pointer w-25 text-center rounded-[5px]'>Submit</button>

      </form>
    </div>
  )
}

export default App