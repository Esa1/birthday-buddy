const Person = ({ id, name, age, image }) => {
  return (
    <div>
      <img
        src={image}
        alt={name}
        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
      />
      <h4>{name}</h4>
      <p>{age} years</p>
    </div>
  )
}
export default Person
