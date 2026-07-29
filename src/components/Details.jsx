import Button from "./Button"
import Watched from "./Watched"

const Details = (props) => {
    const imgSize = {
        width: 100,
        borderRadius: 10,
    }
    return (
        <>
            <center>
                <div className='movie-container'>
                    <br/>

                    {props.addMovies.map(moviee => (
                        <div className="movie-card">
                            <h2>{props.title}</h2>
                            <img style={imgSize} src={props.img} alt={props.imgAlt}/>

                            <br/>

                            <p>Genre: {props.genre}</p>
                            <p>Release Year: {props.year}</p>
                            <p>Have you watched it?</p>
                            <Watched isWatched={props.isWatched} />
                                
                            <br/>

                            <Button />
                        </div>
                    ))}
                </div>
            </center>
        </>
    )
}

export default Details