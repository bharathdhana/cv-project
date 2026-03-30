import {useState} from 'react'
import '../styles/Section.css'

const emptyEducation = {
  school: '',
  degree: '',
  field: '',
  from: '',
  to: '',
  location: ''
}

const hasAllEducationFields = (data) => {
  return data.school && data.degree && data.field && data.location && data.from && data.to
}

const Education = ({ onSave, initialData }) => {
    const [editMode, setEditMode] = useState(true)
    const [info, setInfo] = useState(initialData?.current || emptyEducation)
    const [entries, setEntries] = useState(initialData?.items || [])
    
    const handleChange = (e) => {
        const { name, value } = e.target
        const nextInfo = {...info, [name] : value }
        setInfo(nextInfo)
        if (onSave) {
          onSave({ current: nextInfo, items: entries })
        }
    }

    const handleAdd = () => {
      if (!hasAllEducationFields(info)) {
        return
      }

      const updatedEntries = [...entries, info]
      setEntries(updatedEntries)
      setInfo(emptyEducation)

      if (onSave) {
        onSave({ current: emptyEducation, items: updatedEntries })
      }
    }

    const handleSubmit = (e) => {
      e.preventDefault()
      if (onSave) {
        onSave({ current: info, items: entries })
      }
      setEditMode(false)
    }

    if(!editMode) {
        return (
            <div className='section-result'>
          <h2>Education Entries: {entries.length}</h2>
                <button onClick={() => setEditMode(true) }>Edit</button>
            </div>
        )
    }

    return (
    <div>
      <form className='section-form' onSubmit={handleSubmit}>
        <h3>Education Information</h3>
        <input
        name='school'
        placeholder='School or University'
        value={info.school}
        onChange={handleChange}
        required />
         <input
        name='degree'
        placeholder='Degree (e.g., B.Sc, M.Tech)'
        value={info.degree}
        onChange={handleChange}
        required />
         <input
        name='field'
        placeholder='Field of Study'
        value={info.field}
        onChange={handleChange}
        required />
        <input
        name='location'
        placeholder='Location'
        value={info.location}
        onChange={handleChange}
        required />
        <input
        type='date'
        name='from'
        value={info.from}
        onChange={handleChange}
        required />
        <input
        type='date'
        name='to'
        value={info.to}
        onChange={handleChange}
        required />
        <div className='section-actions'>
          <button type='button' onClick={handleAdd} disabled={!hasAllEducationFields(info)}>Add</button>
          <button type='submit'>Done</button>
        </div>
      </form>
    </div>
  )
}

export default Education
