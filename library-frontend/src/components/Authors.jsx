import {useState} from "react";
import {useMutation} from "@apollo/client/react";
import {EDIT_AUTHOR_BIRTH} from "../queries.js";

const Authors = ({show, authors}) => {
  if (!show) {
    return null
  }

  return (
    <div>
      <h2>authors</h2>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>born</th>
            <th>books</th>
          </tr>
          {authors.length > 0 ? authors.map((a) => (
            <tr key={a.id}>
              <td>{a.name}</td>
              <td>{a.born}</td>
              <td>{a.bookCount}</td>
            </tr>
          )) : (<p>No authors to show</p>)}
        </tbody>
      </table>

      <EditAuthor authors={authors} />
    </div>
  )
}

const EditAuthor = ({authors}) => {
  const [year, setYear] = useState('')
  const [selectedAuthor, setSelectedAuthor] = useState(authors[0].name)
  const [error, setError] = useState(null)

  const [setBirthyear] = useMutation(EDIT_AUTHOR_BIRTH)

  if (authors.length <= 0) return null

  const submit = (event) => {
    event.preventDefault()
    setError(null)

    const yearValue = Number(year)
    if (year.trim().length === 0 || !Number.isInteger(yearValue)) {
      setError('Invalid year')
    }

    console.log({year, selectedAuthor})
    setBirthyear({variables: {name: selectedAuthor, setBornTo: yearValue}})
  }
  return (
    <div>
      <h2>Set author's birthyear</h2>
      <form onSubmit={submit}>
        <div>
          <label htmlFor="author">Author</label>
          <select
            id="author"
            value={selectedAuthor.name}
            onChange={(e) => setSelectedAuthor(e.target.value)}
          >
            {authors.map((a) => (
              <option key={a.id} value={a.name}>{a.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="year">Birthyear</label>
          <input
            type="text"
            id="year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />
        </div>
        {error && (<p style={{color: '#bc0000'}}>{error}</p>)}
        <button type={'submit'}>Save</button>
      </form>
    </div>
  )
}

export default Authors
