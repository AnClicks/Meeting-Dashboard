import { useState } from "react";

export function Input({ placeholder, type, setIsEnabled }) {
    const handleInputChange = (e) => {
        const email = e.target.value;
        const length = email.length;
        localStorage.setItem("email",email);
        if (length > 10) {
            setIsEnabled(true);
        } else {
            setIsEnabled(false);
        }
    };

    return (
        <input 
            type={type} 
            onChange={handleInputChange} 
            placeholder={placeholder} 
            className="rounded-2xl  w-72 px-4 py-2 text-left bg-input-bg text-white cursor-pointer outline-none mt-8"
        />
    );
}