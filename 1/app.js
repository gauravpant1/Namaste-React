/* <div id = "parent">
    <div id = "child">
        <h1> I am an H1 tag. </h1>
    </div>
</div> 
*/

import React from "react";
import ReactDOM from "react-dom/client";

// const parent = React.createElement(
//   "div",
//   { id: "parent" },
//   React.createElement(
//     "div",
//     { id: "child" },
//     React.createElement("h1", {}, "I am an H1 tag.")
//   )
// );

// const heading = React.createElement("h1", { id: "heading" }, "Hello World");
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);


// React element
const heading = <h1 id="heading">Hello World from JSX.</h1>;

// React component
const HeadingComponent = () => (
    <div id="container">
      <h1>This is React Component.</h1>
    </div>
);
  

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HeadingComponent/>);
