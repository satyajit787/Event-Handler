import React, { useState } from 'react'
import './EventHeandler.css'
import SubmitIcone from '../assets/submit_icone.png'
import { useForm } from 'react-hook-form'

const EventHeandler = () => {

    const { register, handleSubmit, required, reset, formState: { errors } } = useForm()
    const [ShowPopup, setShowPopup] = useState(false);

    const onSubmit = (Data) => {
        console.log(Data);
        setShowPopup(true)
        reset()
        setTimeout(() => setShowPopup(false), 3000)

    }

    return (
        <>
            <h1>Event Handler</h1>
            <form onSubmit={handleSubmit(onSubmit)} className='Form'>
                <input {...register('username', { required: true, maxLength: 20, pattern: /^[A-Z a-z]/ })} type="text" placeholder='Username...' />
                {errors.username && <span>Enter Username ( Only letars )</span>}
                <input {...register('email', { required: true, pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ })} type="email" placeholder='Email...' />
                {errors.email && <span>Enter Email</span>}
                <input {...register('password', { required: true, minLength: 8 })} type="password" placeholder='Password...' />
                {errors.password && <span>Enter 8 number Password</span>}
                <button>Submit</button>
            </form>


            {ShowPopup && (
                <div className="bacBalck">
                    <div className="SubmitPop">
                        <img src={SubmitIcone} alt="" width={'50px'} />
                        <h3>Form Submitted!</h3>
                        <p>Thank you for your submission.</p>
                    </div>
                </div>
            )
            }
        </>
    )
}

export default EventHeandler