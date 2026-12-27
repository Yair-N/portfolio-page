import React, { useEffect, useRef } from 'react'
import Image from 'next/image'

const Gallery = ({ title, description, images, onClose }) => {
    const closeRef = useRef(null)

    useEffect(() => {
        const opener = document.activeElement
        const onKey = (e) => {
            if (e.key === 'Escape') onClose()
        }
        const overflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        document.addEventListener('keydown', onKey)
        closeRef.current.focus()
        return () => {
            document.body.style.overflow = overflow
            document.removeEventListener('keydown', onKey)
            opener?.focus()
        }
    }, [onClose])

    return (
        <div role='dialog' aria-modal='true' aria-label={title} onClick={onClose}
            className='fixed inset-0 z-[200] overflow-y-auto overscroll-contain bg-black/90 p-4'>
            <div className='max-w-[1100px] m-auto' onClick={(e) => e.stopPropagation()}>
                <div className='sticky -top-4 z-10 bg-black/80 flex justify-between items-center py-2'>
                    <h3 className='text-xl text-white tracking-wider'>{title}</h3>
                    <button ref={closeRef} type='button' onClick={onClose} aria-label='Close'
                        className='rounded-full bg-gray-800 text-white w-10 h-10'>&#10005;</button>
                </div>
                <p className='pb-6 text-gray-300'>{description}</p>
                {images.map(({ image, caption }) => (
                    <figure key={caption} className='pb-8'>
                        <Image className='rounded-xl w-full h-auto' src={image} alt={caption} unoptimized={image.src.endsWith('.gif')} />
                        <figcaption className='pt-2 text-center text-gray-300'>{caption}</figcaption>
                    </figure>
                ))}
            </div>
        </div>
    )
}

export default Gallery
