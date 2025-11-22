import React from "react";
import ReactDOM from "react-dom/client";

const parent = React.createElement(
    "div",
    {id:"parent"},
    React.createElement(
        "div",
        {id:"child"},
        React.createElement(
            "h1",
            {id:"heading"},
            "Hello from react nested element"
        )
    )
)
// const heading = React.createElement(
//     "h1", 
//     {id : "heading"}, 
//     "Hello world from react!"
// );

// console.log(heading); // Object
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
