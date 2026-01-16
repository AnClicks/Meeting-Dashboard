import { useState } from "react";
import { House } from "./components/House";
import { Webinar} from "./components/Webinar"
import { Billing } from "./components/Billing";
import { UserManage } from "./components/UserManage";
import { Setting } from "./components/Setting";

export function SidebarContent() {
    const [isHomeHover,setIsHomeHover] = useState(false);
    const [isWebinarHover,setIsWebinarHover] = useState(false);
    const [isBillingHover,setIsBillingHover] = useState(false);
    const [isUserHover,setIsUserHover] = useState(false);
    const [isSettingHover,setIsSettingHover] = useState(false);
    return (
        <>
            <div onMouseEnter={() => setIsHomeHover(true)} onMouseLeave={() => setIsHomeHover(false)}  className='flex justify-between ml-2 mr-2 mt-6 hover:bg-gray-200 p-2 rounded-xl cursor-pointer'>
                <div className={`font-medium ${isHomeHover ?'text-input-bg': 'text-gray-400'}`}>Home</div>
                <div>
                <House currentColor={`${isHomeHover ? '#17375e' : 'gray'}`} isHover={isHomeHover}></House>
                </div>
            </div>  
            <div onMouseEnter={() => setIsWebinarHover(true)} onMouseLeave={() => setIsWebinarHover(false)}  className='flex justify-between ml-2 mr-2 mt-6 hover:bg-gray-200 p-2 rounded-xl cursor-pointer'>
                <div className={`font-medium ${isWebinarHover ?'text-input-bg': 'text-gray-400'}`}>Webinars</div>
                <div>
                <Webinar currentColor={`${isWebinarHover ? '#17375e' : 'gray'}`} isHover={isWebinarHover}></Webinar>
                </div>
            </div> 
            <div onMouseEnter={() => setIsBillingHover(true)} onMouseLeave={() => setIsBillingHover(false)}  className='flex justify-between ml-2 mr-2 mt-6 hover:bg-gray-200 p-2 rounded-xl cursor-pointer'>
                <div className={`font-medium ${isBillingHover ?'text-input-bg': 'text-gray-400'}`}>Billing</div>
                <div>
                <Billing currentColor={`${isBillingHover ? '#17375e' : 'gray'}`} isHover={isBillingHover}></Billing>
                </div>
            </div>
            <div onMouseEnter={() => setIsUserHover(true)} onMouseLeave={() => setIsUserHover(false)}  className='flex justify-between ml-2 mr-2 mt-6 hover:bg-gray-200 p-2 rounded-xl cursor-pointer'>
                <div className={`font-medium ${isUserHover ?'text-input-bg': 'text-gray-400'}`}>User Management</div>
                <div>
                <UserManage currentColor={`${isUserHover ? '#17375e' : 'gray'}`} isHover={isUserHover}></UserManage>
                </div>
            </div>
            <div onMouseEnter={() => setIsSettingHover(true)} onMouseLeave={() => setIsSettingHover(false)}  className='flex justify-between ml-2 mr-2 mt-6 hover:bg-gray-200 p-2 rounded-xl cursor-pointer'>
                <div className={`font-medium ${isSettingHover ?'text-input-bg': 'text-gray-400'}`}>Settings</div>
                <div>
                <Setting currentColor={`${isSettingHover ? '#17375e' : 'gray'}`} isHover={isSettingHover}></Setting>
                </div>
            </div>
            {/* <div onMouseEnter={() => setIsHomeHover(true)} onMouseLeave={() => setIsHomeHover(false)}  className='flex justify-between ml-2 mr-2 mt-6 hover:bg-gray-200 p-2 rounded-xl cursor-pointer'>
                <div className={`font-medium ${isHomeHover ?'text-input-bg': 'text-gray-400'}`}>Home</div>
                <div>
                <House currentColor={`${isHomeHover ? '#17375e' : 'gray'}`} isHover={isHomeHover}></House>
                </div>
            </div> */}
            

        </>
    )

}