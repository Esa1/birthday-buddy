import { useState } from 'react'

import buddies from './data'
import List from './List'
import './index.css'

const App = () => {
  const [people, setPeople] = useState(buddies)

  const clearAll = () => {
    setPeople([])
  }

  return (
    <>
      <div style={{ textAlign: 'center', margin: '2rem', fontSize: '1.5rem' }}>
        {people.length} birthdays today
      </div>
      <List people={people} clearAll={clearAll} />
    </>
  )
}
export default App
