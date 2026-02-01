import './App.css'

// define  function component
function TodoItem(){ return <li>Task</li>}

function TodoList() {
  return (
    <ul>
      <TodoItem/>
      <TodoItem/>
      <TodoItem/>
    </ul>
  );
}

function App(){
  return(
    <div>
      <h1>My App</h1>
      <TodoList/>
      <TodoList/>
    </div>
  );
}

export default App;

