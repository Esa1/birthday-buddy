import { useState } from 'react'

import buddies from './data'
import List from './List'

const App = () => {
  const [people, setPeople] = useState(buddies)

  const clearAll = () => {
    setPeople([])
  }

  return (
    <main style={{ flexDirection: 'column' }}>
      <section className="container">
        <h3> {people.length} birthdays today</h3>
      </section>
      <List people={people} />
      <button onClick={clearAll} className="btn btn-block">
        Clear All
      </button>
    </main>
  )
}
export default App
