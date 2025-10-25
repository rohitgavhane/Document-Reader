import React from 'react'
import { Card } from './card'
import { TfiAgenda } from 'react-icons/tfi'
import { useRef } from 'react'



export const Foreground = () => {

    const ref =useRef(null)

    const data = [
        {
            desc : "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eaque cupiditate.",
            FileSize: ".4mb",
            close : false,
            tag : {isopen: true, tagTitle: "Download Now", color: "green"}
        },
        {
            desc : "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eaque cupiditate.",
            FileSize: ".4mb",
            close : false,
            tag : {isopen: true, tagTitle: "Download Now", color: "green"}
        },
        
    ]
    return (
        <div ref={ref} className='top-0 left-0 w-full  h-full fixed z-20 gap-10 p-10 flex-wrap'>
            {data.map((items,index)=>(
                <Card data={items} refernce={ref} />
            ))}
        </div>
    )
}
