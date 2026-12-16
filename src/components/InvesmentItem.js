import React from 'react'

export default function InvesmentItem(props) {
  return (
    <div className='invesment-item flex items-center lg:justify-center mt-3 lg:mt-0'>
        <div className='invesment-number flex items-center justify-center'>
            <div className='w-12.5 h-12.5 lg:w-21.25 lg:h-21.25 rounded-full bg-amber-100'></div>
            <span className='text-3xl black text-black relative left-5 lg:left-10'>{props.number}+</span>
        </div>
        <div className='invesment-text'>
            <p className='text-sm lg:text-xl bold relative left-3 lg:left-6'>{props.text}</p>
        </div>
    </div>
  )
}
