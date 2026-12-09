import './App.css'
import CardWrapper from './components/CardWrapper'
import ProfileCard from './components/ProfileCard'

function App() {
  let names = [
    { id: 1, name: "Devraj", age: 21 },
    { id: 2, name: "Bhuvan", age: 19 },
    { id: 3, name: "Yogesh", age: 24 },
    { id: 4, name: "Rajesh", age: 18 }
  ]

  // Empty Array to show it is not rendering anything.
  // let names = []

  return (
    <>
      <h1>Components...</h1>
      {/*Short-Circuit Rendering*/}
      {names.length === 0 && <p>Components Is Empty Now</p>}
      <CardWrapper>
        {names.map((obj) => (
          <ProfileCard key={obj.id} user={obj} />
        ))}
      </CardWrapper>
    </>
  )
}

export default App
