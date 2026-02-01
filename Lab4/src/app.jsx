import preactLogo from './assets/preact.svg'
import viteLogo from '/vite.svg'
import './app.css'

export function App() {
  const tasks = ["Learn JSX", "Create Components", "Master State"];
  return (
      <div className ="App">
        <h1>My Task list</h1>
        <p>Total tasks: {tasks.length}</p>
        <ul>
          <li>{tasks[0]}</li>
          <li>{tasks[1]}</li>
          <li>{tasks[2]}</li>
        </ul>
    </div>
  );
}

export default App;