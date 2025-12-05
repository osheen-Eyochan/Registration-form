import React from 'react';

const Events = () => {

    const handleClick = () => {
        console.log("you clicked me");
    }

    const handleMouseOver = () => {
        console.log("entering");
    }

    const handleMouseLeave = () => {
        console.log("leaving");
    }
    const handleSubmit=(e)=>{
        e.preventDefalut()
        alert("Form Submitted")
    }

    return (
        <div>
            <button 
                onClick={handleClick}
                onMouseEnter={handleMouseOver}
                onMouseLeave={handleMouseLeave}
            >
                Click Me
            </button>

            <button 
                onClick={() => alert('Hello')}
            >
                Alert Me
            </button>

            <form onSubmit={handleSubmit}>
                <input 
                type="text"
                placeholder='Enter your text' 
                onChange={(e)=>{
                console.log(e.target.value)
                 }}
                 />

                <button type='submit'>Submit</button>
            </form>
        </div>
    );
};

export default Events;
