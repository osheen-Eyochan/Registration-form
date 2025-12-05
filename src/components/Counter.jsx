import React, { useState } from 'react';

const Counter = ({ size }) => {

    const [count, setCount] = useState(0);

    const handleClick = () => {
        setCount(count + size);   // increment by size
    }

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={handleClick}>
                Increase by {size}
            </button>
        </div>
    );
}

export default Counter;
