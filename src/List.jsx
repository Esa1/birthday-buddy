import Person from './Person'

const List = ({ people, clearAll }) => {
  return (
    <>
      {people.map((person) => {
        return <Person key={person.id} {...person} />
      })}
      <button
        onClick={clearAll}
        style={{ marginTop: '1rem', padding: '0.5rem 1rem', fontSize: '1rem' }}
      >
        Clear All
      </button>
    </>
  )
}

export default List
