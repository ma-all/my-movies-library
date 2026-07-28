import { useState } from 'react'
const Button = () => {

    const [likeCount, setlikeCount] = useState(0)

    const [isLiked, setIsLiked] = useState(false)

    const handleCount = () => {
        
        if(!isLiked){
            setlikeCount(likeCount+1)
            setIsLiked(true)
        } else {
            setlikeCount(likeCount-1)
            setIsLiked(false)
        }
    }
    
    return (
        <>
        <button onClick={handleCount}>💗</button>
        <p>Like {isLiked ? `${likeCount}` : `${likeCount}`}</p>
        </>
    )
}

export default Button