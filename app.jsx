import React from "react";
import ReactDOM from "react-dom/client";


// React Element
const jsxHeading = (
        <h1 className="heading">
            Namaste using JSX
        </h1>
    );


// React Component
// Class based components - OLD
// Function Based components - NEW

// React Functional Component
const HeadingComponent = () => (
        <h1 id="heading">
            Namaste using JSX
        </h1>
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(jsxHeading);
