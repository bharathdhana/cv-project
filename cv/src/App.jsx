import { useState } from 'react';
import General from './components/general';
import Education from './components/education';
import Experience from './components/experience';
import CvPreview from './components/cvPreview';
import './styles/Section.css';

function App() {
  const [generalData, setGeneralData] = useState({ name: '', email: '', phone: '' });
  const [educationData, setEducationData] = useState({
    current: {
      school: '',
      degree: '',
      field: '',
      from: '',
      to: '',
      location: '',
    },
    items: [],
  });
  const [experienceData, setExperienceData] = useState({
    current: {
      company: '',
      position: '',
      tasks: '',
      from: '',
      to: '',
    },
    items: [],
  });

  const handleExport = () => {
    window.print();
  };

  return (
    <div className='App'>
      <header>
        <h1>CV Builder</h1>
      </header>
      <main className='app-layout'>
        <section className='form-column'>
          <General onSave={setGeneralData} initialData={generalData} />
          <Education onSave={setEducationData} initialData={educationData} />
          <Experience onSave={setExperienceData} initialData={experienceData} />
        </section>

        <section className='preview-column'>
          <div className='preview-actions'>
            <button type='button' onClick={handleExport}>Export CV</button>
          </div>
          <CvPreview
            general={generalData}
            education={educationData}
            experience={experienceData}
          />
        </section>
      </main>
    </div>
  )
}

export default App