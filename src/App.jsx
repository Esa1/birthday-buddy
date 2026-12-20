import { useState } from 'react'

import buddies from './data'
import List from './List'
import './index.css'

const App = () => {
  const [people, setPeople] = useState(buddies)
  return (
    <>
      <div>{people.length} birthdays today</div>
      <List people={people} />
    </>
  )
}
export default App
