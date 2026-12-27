import Image from 'next/image'
import React, { useCallback, useState } from 'react'
import Gallery from './Gallery'

const ProjectItem = ({ project }) => {


    const { title, backgroundImg, description, projectUrl, gallery } = project
    const [open, setOpen] = useState(false)
    const close = useCallback(() => setOpen(false), [])


    return (
        // The name and the description are always shown, and the whole card opens the gallery.
        <>
        <div onClick={gallery && (() => setOpen(true))} className={`${gallery ? 'cursor-pointer ' : ''}w-full group`}>
            <div className='flex items-center justify-center w-full shadow-xl shadow-gray-400 rounded-xl'>
                <Image className='rounded-xl group-hover:opacity-80 ease-in duration-200 h-auto max-h-[470px]' src={backgroundImg} alt={title} unoptimized={backgroundImg.src.endsWith('.gif')} />
            </div>
            <div className='px-1 pt-8'>
                <h3 className='text-xl tracking-wider'>{title}</h3>
                <p className='py-2'>{description}</p>
                {projectUrl && <a href={projectUrl} target='blank' className='color-main no-underline'>
                    Open {title}
                </a>}
                {gallery && <button type='button' className='color-main shadow-none normal-case underline'>
                    Screenshots
                </button>}
            </div>
        </div>
        {open && <Gallery title={title} description={description} images={gallery} onClose={close} />}
        </>
    )
}

export default ProjectItem
