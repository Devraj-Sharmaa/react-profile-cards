import './App.css'
import ProfileCard from './components/ProfileCard'

function App() {
  // let names = [
  //   { id: 1, name: "Devraj" },
  //   { id: 2, name: "Bhuvan" },
  //   { id: 3, name: "Yogesh" }
  // ]

  // Empty Array to show it is not rendering anything.
  let names = []

  return (
    <>
      <h1>Components...</h1>
      {/*Short-Circuit Rendering*/}
      {names.length === 0 && <p>Components Is Empty Now</p>}
      <ProfileCard names={names} />
    </>
  )
}

export default App
