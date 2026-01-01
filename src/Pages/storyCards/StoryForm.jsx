import { useFormik } from "formik"
import { createStory } from "../../Slices/storySlice"
import { useDispatch, useSelector } from "react-redux"

export default function StoryForm(){
    const { errors } = useSelector((state) =>{
        return state.story
    })
    const dispatch = useDispatch()
    const formik = useFormik({
        initialValues: {
            title: "",
            content: "",
            imageUrl : ""
        },
        onSubmit: (values, { resetForm }) =>{
            console.log("values-stories", values)
            dispatch(createStory({ values, resetForm }))
        }
    })
    return <div>
        <h2> Story Form Component </h2>
        {/* { errors && <p style={{ color:"red" }}> { errors } </p> } */}
        <form onSubmit={formik.handleSubmit}>
            <input 
                type="text"
                name="title"
                onChange={formik.handleChange}
                placeholder="enter title"
                value={formik.values.title}
            />
            <textarea 
                name="content"
                onChange={formik.handleChange}
                placeholder="enter content"
                value={formik.values.content}
            ></textarea>
            <input 
                type="text"
                name="imageUrl"
                onChange={formik.handleChange}
                placeholder="enter image url"
                value={formik.values.imageUrl}
            />
            <input type = "submit" value="create story" />

        </form>
    </div>
}