import React, { useState } from 'react'
import { Copy, Zap } from 'lucide-react'

const Main = () => {
  const number = "0123456789";
  const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerCase = "abcdefghijklmnopqrstuvwxyz";
  const specialChars = "!@#$%^&*()";
  const allchars = number + upperCase + lowerCase + specialChars;

  const [password, setPassword] = useState('');
  const [lengthPassword, setLengthPassword] = useState(12); // default length

  const genratepassword = () => {
    let pwd = '';
    pwd += number[Math.floor(Math.random() * number.length)];
    pwd += upperCase[Math.floor(Math.random() * upperCase.length)];
    pwd += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    pwd += specialChars[Math.floor(Math.random() * specialChars.length)];

    while (pwd.length < lengthPassword) {
      pwd += allchars[Math.floor(Math.random() * allchars.length)];
    }

    // shuffle password (randomize order)
    pwd = pwd.split('').sort(() => Math.random() - 0.5).join('');

    setPassword(pwd);
  };

  return (
    <div className='bg-[#0f172a] min-h-[90vh] flex justify-center items-center flex-col'>
      <div className="p-6 rounded-lg shadow-lg min-w-96 min-h-12 max-w-md w-full bg-gray-800">
        
        <h2 className="text-3xl font-bold text-white">Generate a</h2>
        <p className="text-green-600 text-3xl font-bold">Random Password</p>
        <hr className='border-green-600 mt-2' />

        {/* Password Length Input */}
        <div className="flex items-center justify-between mt-4 text-white">
          <label htmlFor="length">Password Length:</label>
          <input
            id="length"
            type="number"
            min="4"
            max="30"
            value={lengthPassword}
            onChange={(e) => setLengthPassword(Number(e.target.value))}
            className="w-50 bg-white p-2 text-black rounded"
          />
        </div>

        {/* Generated Password + Copy Button */}
        <div className='bg-white mt-4 w-full flex flex-row justify-between rounded'>
          <input
            type="text"
            placeholder='password'
            readOnly
            value={password}
            className='p-4 w-full border-0 outline-0 text-black rounded-l'
          />
          <button
            className='p-4'
            onClick={() => { navigator.clipboard.writeText(password) }}
          >
            <Copy className='text-green-600' size={28} />
          </button>
        </div>

        {/* Generate Button */}
        <button
          className='p-4 mt-4 bg-green-600 w-full text-white rounded-lg flex items-center justify-center gap-2'
          onClick={genratepassword}
        >
          <Zap size={24} />
          Generate Password
        </button>
      </div>
    </div>
  )
}

export default Main
