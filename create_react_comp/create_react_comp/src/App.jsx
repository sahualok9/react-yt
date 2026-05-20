import mouseTracker from "./component/MouseTracker"
function App(){
return ( <mouseTracker
      render={({ x, y }) => (
        <h1>
          The mouse position is ({x}, {y})
        </h1>
      )}
    />);
}
export default App;