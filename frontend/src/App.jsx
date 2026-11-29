import { useState } from 'react'
import Office from './assets/components/Office.jsx'
import AvailableOffices from './assets/components/AvailableOffices.jsx'
import Button from './components/Button.jsx'
import './App.css'

function App() {
  const [page, setPage] = useState('offices')

  return (
    <>
      <nav className="nav">
        <Button
          variant="nav"
          aria-pressed={page === 'offices'}
          onClick={() => setPage('offices')}
        >
          Available Offices
        </Button>
        <Button
          variant="nav"
          aria-pressed={page === 'save'}
          onClick={() => setPage('save')}
        >
          Save office
        </Button>
      </nav>

      {page === 'offices' ? <AvailableOffices /> : <Office />}
    </>
  )
}

export default App
