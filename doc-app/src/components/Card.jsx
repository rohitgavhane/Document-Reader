import React from 'react'
import { LuFileText } from "react-icons/lu";
import { RiDownloadCloudLine } from "react-icons/ri";
import { AiOutlineCloseCircle } from "react-icons/ai";
import { motion, scale } from 'framer-motion'


export const Card = ({data, refernce}) => {
    return (
        <motion.div drag dragConstraints={refernce} whileDrag={{scale:1.1}} className=' relative w-58 h-75 rounded-[25px] bg-zinc-400/10 text-white py-10 px-6 overflow-hidden m-5 '>
            <LuFileText />
            <p className='font-semibold text-sm mt-5 leading-tight tracking-wide'>{data.desc}</p>
            <div className='footer absolute bottom-0 w-full  left-0'>
                <div className='relative flex items-center justify-between w-full mb-2  py-3 px-8'>
                    <h5>{data.FileSize}</h5>
                    <span className='w-7 h-7 rounded-full flex items-center justify-center bg-zinc-600'>
                        {data.close ? <AiOutlineCloseCircle /> :   <RiDownloadCloudLine size=".9em" color='#fff' />}
      </span>
                 
                </div>
                {data.tag.isopen &&  (
                     <div className='tag w-full py-4 bg-green-600 flex items-center justify-center'>
                     <h3 className='text-sm font-semibold' >{data.tag.tagTitle}</h3>
                 </div>
                ) }
              
            </div>
        </motion.div>
    )
}
