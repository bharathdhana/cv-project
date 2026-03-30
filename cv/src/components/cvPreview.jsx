import '../styles/Section.css'

const formatDate = (value) => {
  if (!value) {
    return ''
  }

  const [year, month] = value.split('-')
  if (!year || !month) {
    return value
  }

  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ]

  const monthIndex = Number(month) - 1
  return `${monthNames[monthIndex] || month} ${year}`
}

const hasValues = (obj) => {
  return Object.values(obj || {}).some((value) => String(value || '').trim() !== '')
}

const CvPreview = ({ general, education, experience }) => {
  const educationItems = [...(education?.items || [])]
  const experienceItems = [...(experience?.items || [])]

  if (hasValues(education?.current)) {
    educationItems.push(education.current)
  }

  if (hasValues(experience?.current)) {
    experienceItems.push(experience.current)
  }

  return (
    <article className='cv-preview' id='cv-preview'>
      <header className='cv-header'>
        <h2>{general.name || 'Your Name'}</h2>
        <p>{general.email || 'you@example.com'} | {general.phone || '+1 000 000 0000'}</p>
      </header>

      <section className='cv-block'>
        <h3>Education</h3>
        {educationItems.length === 0 && (
          <p className='cv-muted'>Add education details to preview them here.</p>
        )}

        {educationItems.map((item, index) => (
          <div className='cv-entry' key={`${item.school}-${item.degree}-${index}`}>
            <p className='cv-title'>{item.school || 'School / University'}</p>
            <p>{item.degree || 'Degree'}{item.field ? ` in ${item.field}` : ''}</p>
            <p>{item.location || 'Location'}</p>
            <p>{formatDate(item.from) || 'Start'} - {formatDate(item.to) || 'End'}</p>
          </div>
        ))}
      </section>

      <section className='cv-block'>
        <h3>Experience</h3>
        {experienceItems.length === 0 && (
          <p className='cv-muted'>Add experience details to preview them here.</p>
        )}

        {experienceItems.map((item, index) => (
          <div className='cv-entry' key={`${item.company}-${item.position}-${index}`}>
            <p className='cv-title'>{item.company || 'Company Name'}</p>
            <p>{item.position || 'Position Title'}</p>
            <p>{item.tasks || 'Main responsibilities and achievements.'}</p>
            <p>{formatDate(item.from) || 'Start'} - {formatDate(item.to) || 'End'}</p>
          </div>
        ))}
      </section>
    </article>
  )
}

export default CvPreview
