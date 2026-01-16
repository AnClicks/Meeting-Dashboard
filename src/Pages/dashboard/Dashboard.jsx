import { useState } from "react";
import { Maincontent } from "./components/Maincontent";
import { Sidebar } from "./components/Sidebar";

export function Dashboard() {
    const [sideBarToggle, setSidebarToggle] = useState(true);
    return (
        <>
        <div className="flex">
        <Sidebar sideBarToggle={sideBarToggle} setSidebarToggle={setSidebarToggle}/>
        <Maincontent sideBarToggle={sideBarToggle}/>
        </div>
        </>
    )
}