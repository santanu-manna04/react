import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [charecter, setCharecter] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(number) str += "0123456789"
    if(charecter) str += "!@#$%^&*+-*/"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length +1 )

      pass += str.charAt(char)  
    }

    setPassword(pass)
  }, [length, number, charecter, setPassword])

  const copyPassword = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])


useEffect(() => {
  passwordGenerator()
}, [length, number, charecter, passwordGenerator])



  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-black bg-gray-700'><h1 className='text-white text-center'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-amber-100'>
        <input
        type='text'
        value={password}
        className='outline-none w-full py-1 px-3'
        placeholder='password'
        readOnly
        ref={passwordRef}
        />
        <button 
        onClick ={copyPassword}
        className='bg-blue-600 text-white px-3 py-0.5 shrink-0'
        >Copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1 text-white'>
          <input 
          type='range'
          min={6}
          max={100}
          value={length}
          className='cursor-pointer'
          onChange={(e) => {setLength(e.target.value)}}
          />
          <label>Length: {length}</label>
        </div>
        <div className='flex items-center gap-x-1 text-white'>
          <input
          type='checkbox'
          checked={number}
          id='numberInput'
          onChange={() => {
            setNumber((prev) => !prev)
          }}
          />
          <label htmlFor='numberInput'>Numbers</label>
        </div>
        <div className='flex items-center gap-x-1 text-white'>
          <input
          type='checkbox'
          checked={charecter}
          id='charecterInput'
          onChange={() => {
            setCharecter((char) => !char)
          }}
          />
          <label htmlFor='charecterInput'>Charecters</label>
        </div>
      </div>
    </div>
  )
}

export default App
