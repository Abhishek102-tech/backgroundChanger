import { useState } from 'react'

function App({ onChangeBg }) {

  return (
    <>
      <div className='bg-white rounded-3xl m-[5vh] shadow-lg'>
        <ul className='list-none flex flex-row gap-4 p-4 m-3xl'>
          <li className='rounded-3xl bg-red-600 text-white p-3 cursor-pointer text-xl w-[5vw] text-center' onClick={() => onChangeBg('rgba(255, 0, 0, 0.5)')}>Red</li>
          <li className='rounded-3xl bg-green-600 text-white p-3 cursor-pointer text-xl w-[5vw] text-center' onClick={() => onChangeBg('rgba(0, 255, 0, 0.5)')}>Green</li>
          <li className='rounded-3xl bg-blue-600 text-white p-3 cursor-pointer text-xl w-[5vw] text-center' onClick={() => onChangeBg('rgba(0, 0, 255, 0.5)')}>Blue</li>
        </ul>
      </div>
    </>
  )
}

export default App
