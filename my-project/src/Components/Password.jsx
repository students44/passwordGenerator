import { useState, useEffect, useCallback,useRef  } from "react";
import React from "react";
import Swal from "sweetalert2";


const Password = () => {
  const [length, setLength] = useState(10);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [Password, setPassword] = useState("");

  // calling copy function using useRef
const PasswordRef = useRef(null);

const copyClipboardText = useCallback(() => {
  if (!Password || Password.trim() === "") {
    Swal.fire({
      title: "Error",
      text: "No password to copy! Please generate a password first.",
      icon: "error",
      confirmButtonColor: "#f97316",
      timer: 1600,
      showConfirmButton: false,
    });
    return; 
  }

  if (PasswordRef.current) {
    PasswordRef.current.select();
    PasswordRef.current.setSelectionRange(0, 9999); // For mobile devices

    window.navigator.clipboard.writeText(Password);
    setPassword(""); 

    Swal.fire({
      title: "Copied!",
      text: "Password has been copied to clipboard.",
      icon: "success",
      confirmButtonColor: "#f97316",
      timer: 1500,
      showConfirmButton: false,
    });
  }
}, [Password]);

   

  const passwordGenerate = useCallback(() => {
    let password = "";
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    // if numberAllowed is true then add numbers to chars
    if (numberAllowed) chars += "0123456789";
    // if characterAllowed is true then add special characters to chars
    if (characterAllowed) chars += "!@#$%^&*()_+~`|?><,./-=";

    for (let index = 1; index <= length; index++) {
      let char = Math.floor(Math.random() * chars.length + 1);
      password += chars.charAt(char);
      setPassword(password);
    }
  }, [length, numberAllowed, characterAllowed, setPassword]);

// passwordGenerate(); // this will cause infinite loop

// useEffect to call passwordGenerate when length, numberAllowed, characterAllowed changes

useEffect(()=>{
  passwordGenerate()
}, [length, numberAllowed, characterAllowed, passwordGenerate]);
  return (
   <>
  <div className="w-full min-h-screen flex justify-center items-center bg-gray-900 px-4 py-8">
    <div className="w-full max-w-3xl bg-gray-800 shadow-2xl rounded-2xl p-6 sm:p-8 text-white">
      {/* Title */}
      <h3 className="text-2xl sm:text-3xl font-semibold text-center text-orange-400 mb-6 sm:mb-8">
        🔐 Password Generator
      </h3>

      {/* Input & Button Container */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 bg-gray-700 rounded-xl p-4 shadow-inner">
        {/* Password Input */}
        <div className="sm:col-span-4">
          <input
            type="text"
            value={Password}
            ref={PasswordRef}
            readOnly
            placeholder="Generated password will appear here..."
            className="w-full h-12 px-4 text-base sm:text-lg text-center text-gray-200 bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 font-mono"
          />
        </div>

        {/* Copy Button */}
        <div className="sm:col-span-1 flex justify-center sm:justify-end">
          <button
            onClick={copyClipboardText}
            className="w-full sm:w-auto px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-md"
          >
            Copy
          </button>
        </div>
      </div>

      {/* Range and Checkboxes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 sm:mt-4">
        {/* Length Range */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
          <input
            type="range"
            className="cursor-pointer w-full sm:w-40"
            min={4}
            max={100}
            value={length}
            id="length"
            onChange={(e) => setLength(e.target.value)}
          />
          <label className="text-gray-400">Length: {length}</label>
        </div>

        {/* Number Checkbox */}
        <div className="flex items-center justify-between sm:justify-start gap-2 w-full">
          <input
            type="checkbox"
            id="numbers"
            defaultChecked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
            className="w-4 h-4 cursor-pointer"
          />
          <label htmlFor="numbers" className="text-gray-400 cursor-pointer">
            Numbers Allowed {numberAllowed ? "✅" : ""}
          </label>
        </div>

        {/* Character Checkbox */}
        <div className="flex items-center justify-between sm:justify-start gap-2 w-full">
          <input
            type="checkbox"
            id="characters"
            defaultChecked={characterAllowed}
            onChange={() => setCharacterAllowed((prev) => !prev)}
            className="w-4 h-4 cursor-pointer"
          />
          <label htmlFor="characters" className="text-gray-400 cursor-pointer">
            Characters Allowed {characterAllowed ? "✅" : ""}
          </label>
        </div>
      </div>
    </div>
  </div>

  {/* Optional Footer */}
  <p className="text-center text-sm text-gray-400 mt-6">
    Create strong and secure passwords instantly ⚡
  </p>
</>


  );
};

export default Password;
