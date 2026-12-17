import './App.css'
import CardWrapper from './components/CardWrapper'
import ProfileCard from './components/ProfileCard'

function App() {
  let teamMembers = [
    { id: 1, name: "Sonal", designation: "Software Developer", imgsrc: "https://i.pinimg.com/736x/c8/f7/59/c8f759e877592916ebe50250ce5b3269.jpg" },
    { id: 2, name: "Rachit", designation: "UI/UX Designer", imgsrc: "https://i.pinimg.com/736x/85/25/f7/8525f7b57a9cb7b7edcf8b8455f0ed9a.jpg" },
    { id: 3, name: "Piyush", designation: "Content Writer", imgsrc: "https://i.pinimg.com/736x/f4/0c/6f/f40c6f5fc070d90ee72eda4f797c6ad2.jpg" },
    { id: 4, name: "Riya", designation: "UI/UX Designer", imgsrc: "https://i.pinimg.com/736x/95/bc/3e/95bc3e40e3e115fcd7708949e3c30ce7.jpg" }
  ]

  // Empty Array to show it is not rendering anything.
  // let names = []

  return (
    <>
      <h1 className='bg-red-800 text-4xl text-white text-center'>Meet Our Team Members</h1>
      {/*Short-Circuit Rendering*/}
      {teamMembers.length === 0 && <p>Components Is Empty Now</p>}
      <CardWrapper>
        {teamMembers.map((obj) => (
          <ProfileCard key={obj.id} user={obj} />
        ))}
      </CardWrapper>
    </>
  )
}

export default App