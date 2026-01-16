import { useState, useRef, useEffect } from "react";
import { Button } from "./Button";
import { useNavigate } from "react-router-dom";

export function Otp({ number = 6 }) {
    const [timeLeft, setTimeLeft] = useState(30);
    const [isRunning, setIsRunning] = useState(true);

    useEffect(() => {
        let timerId;
        if (isRunning && timeLeft > 0) {
            timerId = setInterval(() => {
                setTimeLeft((previous) => previous - 1);
                console.log(timeLeft);
            }, 1000);
        }
        else if (timeLeft == 0) {
            clearInterval(timerId);
            setIsRunning(false);
        }
        return () => clearInterval(timerId);

    }, [isRunning, timeLeft])
    const navigate = useNavigate();

    function onVerifyClick() {
        if (isEnabled) {
            navigate('/dashboard')
        }
        else {
            return;
        }
    }
    const [otp, setOtp] = useState(new Array(number).fill(""));
    const inputRefs = useRef([]);

    let isEnabled = !(otp.some((value) => value == ""))

    const handleChange = (element, index) => { 
        const value = element.value;
        if (isNaN(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        if (value && index < number - 1) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key == "Backspace") {
            if (!otp[index] && index > 0) {
                inputRefs.current[index - 1].focus();
            }
        }
    }
    return (
        <div className="flex flex-col items-center gap-4 mt-4">
            <div className="flex justify-center gap-2">
                {otp.map((data, index) => {
                    return (
                        <input
                            key={index}
                            type="text"
                            maxLength="1"

                            ref={(el) => (inputRefs.current[index] = el)}

                            value={data}

                            onChange={(e) => handleChange(e.target, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}

                            className="w-10 h-[50px] rounded-xl bg-input-bg outline-none pc-3 text-white text-center text-lg focus: ring-blue-300 transition-all"
                        >
                        </input>
                    )
                })}

            </div>
            <div className="flex">
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="size-5 mt-0.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>

                </div>
                <div className="text-gray-300 ml-1.5">
                    00:{timeLeft}
                </div>
            </div>
            <div onClick={onVerifyClick} className={`${isEnabled ? 'bg-custom-green text-black' : 'bg-button-bg text-gray-300'}  w-72 px-12 py-2 cursor-pointer rounded-xl mt-4 flex justify-center`}>
                Verify
            </div>
            <div className="text-gray-500">
                Can't find the email? Click{' '}
                <span
                    className="cursor-pointer text-gray-300 underline hover:text-white transition-colors"
                    onClick={() => {
                        setIsRunning(true);
                        setTimeLeft(30);
                    }}
                >
                    here
                </span>{' '}
                to resend.
            </div>
        </div>
    )
}