// rendered props example using class
// 1. The Wrapper Component
// class MouseTracker extends React.Component {
//   state = { x: 0, y: 0 };

//   handleMouseMove = (event) => {
//     this.setState({
//       x: event.clientX,
//       y: event.clientY
//     });
//   };

//   render() {
//     return (
//       <div style={{ height: '100vh' }} onMouseMove={this.handleMouseMove}>
//         {/* Call the render prop function, passing the state */}
//         {this.props.render(this.state)}
//       </div>
//     );
//   }
// }

// // 2. Using the Render Prop
// class App extends React.Component {
//   render() {
//     return (
//       <div>
//         <h1>Move the mouse around!</h1>
//         <MouseTracker render={(mouse) => (
//           // Define exactly what to display using the provided mouse data
//           <p>The current mouse position is ({mouse.x}, {mouse.y})</p>
//         )} />
//       </div>
//     );
//   }
// }

// rendered props example using hooks
import React, { useState } from "react";

// 1. Logic Wrapper Component (The Provider)
export default MouseTracker = ({ render }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    setPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  return (
    <div style={{ height: "100vh" }} onMouseMove={handleMouseMove}>
      {/* The component doesn't know what it's rendering; 
          it just passes state to the 'render' prop function */}
      {render(position)}
    </div>
  );
};