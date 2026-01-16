
import { SidebarContent } from "../SidebarContent";
import { SidebarButton } from "./SidebarButton";

export function Sidebar({sideBarToggle,setSidebarToggle}) {
    function sidebarButton (){
        setSidebarToggle(!sideBarToggle)
    }
    return (
        <>
       <div className={`fixed top-0 left-0 transition-all duration-300 z-100 ${sideBarToggle ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            <div onClick={sidebarButton} className='hover:cursor-pointer'>
                {!sideBarToggle && <SidebarButton currentColor={'white'}/>}
            </div>
       </div>

       <div className={` z-100 fixed h-screen bg-gray-50 top-0 left-0  md:relative transition-all duration-300 ease-in-out ${sideBarToggle ? 'w-80' : 'w-0'} overflow-hidden whitespace-nowrap `}>
        <div onClick={sidebarButton} className='hover:cursor-pointer'>
            <SidebarButton currentColor={'black'}/>
        </div>
            <SidebarContent></SidebarContent>
       </div>
        </>
       
    )
   
  
}
