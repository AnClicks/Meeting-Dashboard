import { Callender } from "./Callender";
import { Drop } from "./Down";
import { LeftArrow } from "./LeftArrow";
import { MeetingCalender } from "./MeetingCalender";
import { Plus } from "./Plus";
import { Recording } from "./Recording";
import { RightArrow } from "./RightArrow";
import { Video } from "./Video";

export function Maincontent() {
    const currDate = new Date();
    // console.log(currDate.getDate()+" "+currDate.getDay()+1 +" "+currDate.getFullYear());
    const dayNames = [" Sunday", " Monday", " Tuesday", " Wednesday", " Thrusday", " Friday", " Saturday"];
    const monthNames = [" January", " Feburary", " March", " April", " May", " June", " July", " August", " September", " October", " November", " December"];
    const date = currDate.getDate();
    const day = currDate.getDay();
    const year = currDate.getFullYear();
    const month = currDate.getMonth();
    const email = localStorage.getItem('email');
    return (
        <>
            <div className="w-full bg-gray-100">
                <div className="w-full bg-cover bg-center h-32 p-8 mb-4 relative" style={{ backgroundImage: "url('/banner.png')" }}>
                </div>
                <div className="grid grid-cols-10 gap-8 pl-8 pr-8">
                    <div className="h-80 rounded-2xl shadow bg-gray-50 md:col-span-2 -translate-y-12 col-span-10 hidden lg:block ">
                        <div className="grid place-items-center mt-4">
                            <img src="/profile.png" className="rounded-2xl h-30 w-32 mt-5 "></img>
                            <p className="font-bold mt-6">Akash Kumar</p>
                            <div className="grid place-items-center mt-2 text-sm text-gray-400">
                                <p >{email}</p>
                                <p className="mt-1">7294183861</p>
                                <p className="mt-3">Bhubaneshwar, India</p>
                            </div>
                        </div>
                    </div>
                    <div className="h-20 mt-6 rounded-2xl  md:col-span-5 pb-2 col-span-10">
                        <div className='font-medium'>
                            {dayNames[day]},{date}{monthNames[month]},
                        </div>
                        <div>
                            <p className=' mt-3 text-2xl font-bold text-background'>Good Morning, Akash Kumar👋</p>
                        </div>
                        <div className=" md:mt-12 mt-100 h-96 rounded-2xl shadow  md:col-span-5 col-span-10 bg-gray-50">
                            <div >
                                <div className="p-0.5">
                                </div>
                                <div className=" ml-6 mr-6 p-2 rounded-2xl bg-gray-20 mt-4">
                                    <div className="flex  justify-between font-medium text-lg text-gray-700 shadow-sm rounded-xl p-2">
                                        <div className="flex ">
                                            <Callender />
                                            <p className="ml-4">{dayNames[day]},{date}{monthNames[month]},</p>
                                            <p className="ml-2">{year}</p>
                                            <div className="ml-4 mt-2">
                                                <Drop />
                                            </div>
                                        </div>
                                        <div className="flex mt-1 mr-2">
                                            <LeftArrow />
                                            <div className="ml-2">
                                                <RightArrow />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="ml-6 mr-6 p-2 rounded-2xl bg-gray-50 mt-1 shadow-sm">
                                    <div className="flex p-2">
                                        <div>
                                            <p className='text-lg text-gray-800 font-medium mb-1.5'>11:30 AM</p>
                                            <p className='text-xs text-gray-500 font-medium'>11:30 AM</p>
                                        </div>
                                        <div className="w-0.5 bg-blue-400 ml-2 mr-2 rounded-2xl "></div>
                                        <div>
                                            <div className="flex">
                                                <p className="text-sm text-gray-500 mb-1 mr-1.5">Live</p>
                                                <Video currentColor={"red"}></Video>
                                            </div>
                                            <p className="text-lg text-gray-800 font-medium">UX Webbinar</p>
                                        </div>
                                    </div>

                                </div>
                                <div className="ml-6 mr-6 p-2 rounded-2xl bg-gray-50 mt-1 shadow-sm">
                                    <div className="flex p-2">
                                        <div>
                                            <p className='text-lg text-gray-800 font-medium mb-1.5'>11:30 AM</p>
                                            <p className='text-xs text-gray-500 font-medium'>11:30 AM</p>
                                        </div>
                                        <div className="w-0.5 bg-blue-400 ml-2 mr-2 rounded-2xl "></div>
                                        <div>
                                            <div className="flex">
                                                <p className="text-sm text-gray-500 mb-1 mr-1.5">Upcomming</p>
                                                <Video currentColor={"blue"}></Video>
                                            </div>
                                            <p className="text-lg text-gray-800 font-medium">My first Webinar</p>
                                        </div>
                                    </div>

                                </div>
                                <div className="ml-6 mr-6 p-2 rounded-2xl bg-gray-50 mt-1 shadow-sm">
                                    <div className="flex p-2">
                                        <div>
                                            <p className='text-lg text-gray-800 font-medium mb-0.5'>11:30 AM</p>
                                            <p className='text-xs text-gray-500 font-medium'>11:30 AM</p>
                                        </div>
                                        <div className="w-0.5 bg-blue-400 ml-2 mr-2 rounded-2xl "></div>
                                        <div>
                                            <div className="flex">
                                                <p className="text-sm text-gray-500 mb-1 mr-1.5">Upcomming</p>
                                                <Video currentColor={"blue"}></Video>
                                            </div>
                                            <p className="text-lg text-gray-800 font-medium">Important Webinar</p>
                                        </div>
                                    </div>

                                </div>
                                <div>
                                    <div></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className=" md:mt-36 h-75 rounded-2xl shadow bg-gray-50 md:col-span-3 col-span-10">
                        <div className="flex justify-between ml-24 mr-24 mt-8 md:ml-12 md:mr-12">
                            <div className=" bg-custom-green p-3 rounded-xl">
                                <MeetingCalender />
                            </div>
                        <div className=" bg-custom-green p-3 rounded-xl ">
                           <Plus/>
                        </div>
                        </div>
                        <div className="flex justify-between ml-14 mr-16 mt-2 md:ml-5 md:mr-5">
                            <div className='font-medium'>
                                <p>Schedule a Webinar</p>
                            </div>
                            <div className='font-medium'>
                                <p>Join a Webinar</p>
                            </div>
                        </div>
                        <div className="flex justify-between ml-24 mr-12 mt-8 md:ml-12 md:mr-12">
                        <div className=" bg-custom-green p-3 rounded-xl ">
                                <Recording/>
                            </div>
                        </div>
                        <div className="flex justify-between ml-16 mt-2 md:ml-5">
                            <div className='font-medium'>
                                <p>Open Recordings</p>
                            </div>
                           
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}