
export const Button =({
    onClick,isEnabled,text
})=>{
    return(
        <div onClick={onClick} className={`${isEnabled?'bg-custom-green text-black': 'bg-button-bg  text-gray-300'} px-12 py-2 cursor-pointer rounded-2xl mt-6 flex justify-center`}>
            {text}
        </div>
    )
}