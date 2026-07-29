import Details from "./Details";
import { useState } from "react";

const Form =(props) => {
    const initialState = {
        title: '',
        img: '',
        imgAlt: '',
        genre: '',
        year: '',
    }

    const [formData, setFormData] = useState(initialState)

    const handleChange = (event) => {
        setFormData({...formData, [event.target.name]: event.target.value})
    }
    
    const handleSubmit = (event) => {
        event.preventDefault()
        const newMovie = {
            ...formData,
            id: crypto.randomUUID()
        }
        props.setAddMovies([...props.newMovie])
        setFormData(initialState)
    }

    return (
        <diV>
            <form onSubmit={handleSubmit}>
                Title:
                <input type='text' name='title' value={formData.title} onChange={handleChange} />
                <br/>

                Image:
                <input type='text' name='img' value={formData.img} onChange={handleChange} />
                <br/>

                Image Alternative:
                <input type='text' name='imgAlt' value={formData.imgAlt} onChange={handleChange} />
                <br/>

                Genre:
                <input type='text' name='genre' value={formData.genre} onChange={handleChange} />
                <br/>

                Year Relased:
                <input type='number' name='year' value={formData.year} onChange={handleChange} />
                <br/>

                <button type='submit'>Add Movie</button>

            </form>
        </diV>
    )
}

export default Form