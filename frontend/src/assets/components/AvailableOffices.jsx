import { useEffect, useState } from 'react'
import { OFFICES_API } from '../../api.js'
import Button from '../../components/Button.jsx'
import Input from '../../components/Input.jsx'

function AvailableOffices() {
  const [search, setSearch] = useState('')
  const [result, setResult] = useState({ offices: [], error: '', loaded: false })
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    let ignore = false
    fetch(`${OFFICES_API}/all`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server responded with ${res.status}`)
        return res.json()
      })
      .then((data) => {
        if (!ignore) setResult({ offices: data, error: '', loaded: true })
      })
      .catch(() => {
        if (!ignore) {
          setResult({
            offices: [],
            error: 'Could not load offices. Is the backend running on port 1014?',
            loaded: true,
          })
        }
      })

    return () => {
      ignore = true
    }
  }, [])

  const { offices, error, loaded } = result
  const query = search.trim().toLowerCase()
  const filteredOffices = offices.filter((office) =>
    office.name.toLowerCase().includes(query) ||
    String(office.officeNumber).includes(query),
  )

  const handleDelete = async (office) => {
    const ok = window.confirm(
      `Delete office "${office.name}" (number ${office.officeNumber})?`,
    )
    if (!ok) return

    setDeletingId(office.id)
    try {
      const res = await fetch(`${OFFICES_API}/delete/${office.id}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        setResult((r) => ({
          ...r,
          offices: r.offices.filter((o) => o.id !== office.id),
        }))
        alert('Office deleted successfully!')
      } else {
        const message = (await res.text()).trim()
        alert(message || 'Could not delete this office.')
      }
    } catch {
      alert('Could not reach the server. Is the backend running on port 1014?')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="page">
      <h1>Available Offices</h1>

      <div className="search">
        <label htmlFor="office-search">Search:</label>
        <Input
          id="office-search"
          type="text"
          placeholder="Office name or number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table className="office-table">
        <thead>
          <tr>
            <th>id</th>
            <th>Name</th>
            <th>Office Number</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {!loaded && (
            <tr>
              <td colSpan="4" className="table-message">Loading offices…</td>
            </tr>
          )}

          {loaded && error && (
            <tr>
              <td colSpan="4" className="table-message error">{error}</td>
            </tr>
          )}

          {loaded && !error && filteredOffices.length === 0 && (
            <tr>
              <td colSpan="4" className="table-message">
                {query ? 'No offices match your search.' : 'No offices yet.'}
              </td>
            </tr>
          )}

          {loaded &&
            !error &&
            filteredOffices.map((office, index) => (
              <tr key={office.id}>
                <td title={office.id}>{index + 1}</td>
                <td>{office.name}</td>
                <td>{office.officeNumber}</td>
                <td>
                  <Button
                    variant="danger"
                    disabled={deletingId === office.id}
                    onClick={() => handleDelete(office)}
                  >
                    {deletingId === office.id ? 'Deleting…' : 'Delete'}
                  </Button>
                  <Button
                    variant="secondary"
                    disabled
                    title="Update will be available in a future version."
                  >
                    Update
                  </Button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  )
}

export default AvailableOffices
