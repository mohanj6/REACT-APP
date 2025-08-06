import React from "react";
import Child from './child';

function Parent() {
    const handleClick = () => {
        alert('Button clicked in Child!');
    };
return <Child onClick={handleClick} />;
}

export default Parent;