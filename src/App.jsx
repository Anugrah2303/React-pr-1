import Group from "./components/group"
import people from "./components/Peoples"
import './App.css'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Group people={people} />
    </div>
  )
}

export default App