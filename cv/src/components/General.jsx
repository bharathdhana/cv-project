import {useState} from 'react'
import '../styles/Section.css'

const General = ({ onSave, initialData }) => {
    const [editMode, setEditMode] = useState(true)
  const [info, setInfo] = useState(initialData || { name: '', email: '', phone: ''})
    
    const handleChange = (e) => {
        const { name, value } = e.target
        const nextInfo = {...info, [name] : value }
        setInfo(nextInfo)
        if (onSave) {
          onSave(nextInfo)
        }
    }

    const handleSubmit = (e) => {
      e.preventDefault()
      if (onSave) {
        onSave(info)
      }
      setEditMode(false)
    }

    if(!editMode) {
        return (
            <div className='section-result'>
                <h2>{info.name}</h2>
                <p>Email: {info.email}</p>
                <p>Phone: {info.phone}</p>
                <button onClick={() => setEditMode(true) }>Edit</button>
            </div>
        )
    }

    return (
    <div>
      <form className='section-form' onSubmit={handleSubmit}>
        <h3>General Information</h3>
        <input
        name='name'
        placeholder='Name'
        value={info.name}
        onChange={handleChange}
        required />
         <input
        name='email'
        placeholder='Email'
        value={info.email}
        onChange={handleChange}
        required />
         <input
        name='phone'
        placeholder='Phone'
        value={info.phone}
        onChange={handleChange}
        required />
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default General
