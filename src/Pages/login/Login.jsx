import { useState } from "react";
import { Otp } from "../../components/OTPbox";
import { Logo } from "../../components/icons/Logo";

export const  Login = ({}) =>{
    const email = localStorage.getItem("email");
    const [isEnabled,setIsEnabled] = useState(false);
   
    return(
        <>
        <div className="flex justify-center h-screen bg-background">
                    <div className='pt-18'>
                        <div className="flex justify-center">
                       <Logo/>
                        <span className='text-2xl text-custom-green font-semibold ml-4'>Webinar</span>
                        <span className='text-2xl font-semibold text-gray-300'>.gg</span>
                        </div>
                        <div className= " flex justify-center text-gray-300 font-semibold text-2xl mt-18 ">Check Your Email For A Code</div>

                        <div className=" text-center mt-14 text-base text-gray-400">Please enter the verification code send to your email id {email}</div>
                        <Otp number={6} setIsEnabled={setIsEnabled}></Otp>
                    </div>
                </div>
        </>
    )
}  