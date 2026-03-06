import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>  
        <a id="scoll-top"
        class="scroll-top w-17.5 h-17.5 rounded-[50%] bg-[#0075FF] fixed left-5 bottom-5 flex items-center justify-center"
        href="#">
        <i class="fa-solid fa-angle-up text-white text-[30px]"></i>
    </a>
    </>

  )
}

export default App
