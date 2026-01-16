
import { Input } from "../../components/Input" 
import { Button } from "../../components/Button"
import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { Logo } from "../../components/icons/Logo";

export const  HomePage = () =>{
    const [isEnabled,setIsEnabled] = useState(false);
    const navigate = useNavigate();
    function userInputOnclick(){
        if(isEnabled){
            navigate('/Login');
        }
        else{
            return;
        }
    }
    return (
        <div className="flex justify-center h-screen bg-background">
            <div className='pt-18'>
                <div className="flex justify-center">
                <span>
                <Logo/>
                </span>
                <span className='text-2xl text-custom-green font-semibold ml-4'>Webinar</span>
                <span className='text-2xl font-semibold text-gray-300'>.gg</span>
                </div>
                <div className= " flex justify-center text-gray-300 font-semibold text-2xl mt-18 ">Let's Get Started </div>
                <Input type="text" placeholder="Username..." setIsEnabled={setIsEnabled}></Input>
                <Button onClick={userInputOnclick} isEnabled={isEnabled} text={"Continue"}/>

            </div>
        </div>
    )
}