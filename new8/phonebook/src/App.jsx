import React, { useState } from 'react'
import './App.css'

export default function App() {
  const [page, setPage] = useState('contacts') 
  const [contacts, setContacts] = useState([
    { id: 1, firstName: 'Іван', lastName: 'Петренко', phone: '123-456-789' },
    { id: 2, firstName: 'Марія', lastName: 'Шевченко', phone: '987-654-321' },
  ])

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const saveContact = () => {
    if (!firstName || !lastName || !phone) {
      alert('Будь ласка, заповніть усі поля!')
      return
    }

    const newContact = {
      id: Date.now(),
      firstName,
      lastName,
      phone
    }

    setContacts([...contacts, newContact])
    setFirstName('')
    setLastName('')
    setPhone('')
    setPage('contacts') 
  }
  const deleteContact = (id) => {
    if (confirm('Видалити цей контакт?')) {
      setContacts(contacts.filter(c => c.id !== id))
    }
  }

  return (
    <div className="app">
      <header>
        <button
          className={page === 'contacts' ? 'active' : ''}
          onClick={() => setPage('contacts')}
        >
          📇 Контакти
        </button>
        <button
          className={page === 'add' ? 'active' : ''}
          onClick={() => setPage('add')}
        >
          ➕ Додати контакт
        </button>
      </header>

      {page === 'contacts' && (
        <div className="contacts">
          <h2>📞 Список контактів</h2>
          <table>
            <thead>
              <tr>
                <th>Ім’я</th>
                <th>Прізвище</th>
                <th>Телефон</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {contacts.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center' }}>Немає контактів</td>
                </tr>
              ) : (
                contacts.map(c => (
                  <tr key={c.id}>
                    <td>{c.firstName}</td>
                    <td>{c.lastName}</td>
                    <td>{c.phone}</td>
                    <td>
                      <button className="delete" onClick={() => deleteContact(c.id)}>🗑️ Видалити</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {page === 'add' && (
        <div className="form">
          <h2>➕ Додати контакт</h2>
          <input
            type="text"
            placeholder="Ім’я"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Прізвище"
            value={lastName}
            onChange={e => setLastName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Телефон"
            value={phone}
            onChange={e => setPhone(e.target.value)}
          />
          <div className="buttons">
            <button onClick={saveContact}>💾 Зберегти</button>
            <button onClick={() => setPage('contacts')}>↩️ Відміна</button>
          </div>
        </div>
      )}
    </div>
  )
}
