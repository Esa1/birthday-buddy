import { useState } from 'react'
import buddies from './data'
import './index.css'

const App = () => {
  const [people, setPeople] = useState(buddies)
  return (
    <>
      <div>{people.length} birthdays today</div>

      {people.map((person) => {
        const { id, name, age, image } = person
        return (
          <div key={id}>
            <img src={image} alt={name} />
            <h4>{name}</h4>
            <p>{age} years</p>
          </div>
        )
      })}
    </>
  )
}
export default App
