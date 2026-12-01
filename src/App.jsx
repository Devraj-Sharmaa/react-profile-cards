import './App.css'
import ProfileCard from './components/ProfileCard'

function App() {
  let names = ['Devraj sharma', 'Rahul sharma', 'Aman sharma']
  return (
    <>
      <ProfileCard names={names} />
    </>
  )
}

export default App
