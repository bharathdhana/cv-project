import {useState} from 'react'
import '../styles/Section.css'

const emptyExperience = { company: '', position: '', tasks: '', from: '', to: '' }

const hasAllExperienceFields = (data) => {
  return data.company && data.position && data.tasks && data.from && data.to
}

const Experience = ({ onSave, initialData }) => {
    const [editMode, setEditMode] = useState(true)
  const [exp, setExp] = useState(initialData?.current || emptyExperience)
  const [entries, setEntries] = useState(initialData?.items || [])
    
    const handleChange = (e) => {
        const { name, value } = e.target
        const nextExp = {...exp, [name] : value }
        setExp(nextExp)
        if (onSave) {
          onSave({ current: nextExp, items: entries })
        }
    }

    const handleAdd = () => {
      if (!hasAllExperienceFields(exp)) {
        return
      }

      const updatedEntries = [...entries, exp]
      setEntries(updatedEntries)
      setExp(emptyExperience)

      if (onSave) {
        onSave({ current: emptyExperience, items: updatedEntries })
      }
    }

    const handleSubmit = (e) => {
      e.preventDefault()
      if (onSave) {
        onSave({ current: exp, items: entries })
      }
      setEditMode(false)
    }

    if(!editMode) {
        return (
            <div className='section-result'>
                <h2>Experience Entries: {entries.length}</h2>
                <button onClick={() => setEditMode(true) }>Edit</button>
            </div>
        )
    }

    return (
    <div>
      <form className='section-form' onSubmit={handleSubmit}>
        <h3>Experience</h3>
        <input 
        name="company" 
        placeholder="Company Name" 
        value={exp.company} 
        onChange={handleChange} />
        <input 
        name="position" 
        placeholder="Position Title" 
        value={exp.position} 
        onChange={handleChange} />
        <textarea 
        name="tasks" 
        placeholder="Main Responsibilities" 
        value={exp.tasks} 
        onChange={handleChange} />
        <input 
        type="date" 
        name="from" 
        value={exp.from} 
        onChange={handleChange} />
        <input
        type="date" 
        name="to" 
        value={exp.to} 
        onChange={handleChange} />
        <div className='section-actions'>
          <button type='button' onClick={handleAdd} disabled={!hasAllExperienceFields(exp)}>Add</button>
          <button type='submit'>Done</button>
        </div>
      </form>
    </div>
  )
}

export default Experience
