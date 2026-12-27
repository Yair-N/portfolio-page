import Image from 'next/image'
// import Link from 'next/link'
import React, { useCallback, useState } from 'react'
import Gallery from './Gallery'

const ProjectItem = ({ project }) => {


    const { title, backgroundImg, description, projectUrl, gallery } = project
    const [open, setOpen] = useState(false)
    const close = useCallback(() => setOpen(false), [])


    return (
        // The whole card opens the gallery: on a touch screen a tap may land on the picture or on the text over it.
        <>
        <div onClick={gallery && (() => setOpen(true))} className={`${gallery ? 'cursor-pointer ' : ''}relative flex items-center justify-center h-auto w-full shadow-xl shadow-gray-400 rounded-xl group hover:bg-gradient-to-r from-[#5651e5]/30 to-[#709dff]/30`}>
            <Image className='rounded-xl group-hover:opacity-10 h-auto max-h-[470px]' src={backgroundImg} alt={gallery ? title : '/'} unoptimized={backgroundImg.src.endsWith('.gif')} />
            <div className='hidden group-hover:block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]'>
                <h3 className='pb-4 text-2xl text-white tracking-wider text-center'>{title}</h3>
                <p >
                    <span className='text-white text-md text-left'>{description}</span>
                    {projectUrl && <span>  <br /> <a href={projectUrl} target='blank' className='text-[#8d62f3] text-md  decoration-inherit no-underline'>
                        Open {title}
                    </a></span>}
                </p>
                {gallery && <button type='button' className='text-[#8d62f3] text-md'>
                    Screenshots
                </button>}
            </div>
        </div>
        {open && <Gallery title={title} description={description} images={gallery} onClose={close} />}
        </>
    )
}

export default ProjectItem