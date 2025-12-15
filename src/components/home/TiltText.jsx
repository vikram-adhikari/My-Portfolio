import React from 'react';

const TiltText = (props) => {

    return (
        <div id='tilt-div' ref={props.tiltProp} className='mt-6 w-fit'>
            <h1 className='text-6xl uppercase font-[variant3] text-white'>I'm 
            <span className='font-[variant5] text-7xl bg-linear-to-b from-[#05006e] to-[#00d4ff] bg-clip-text text-transparent'> VIKRAM ADHIKARI</span></h1>
            <h1 className='text-6xl uppercase font-[variant3] text-white'>FullStack Developer</h1>
        </div>
    );
}

export default TiltText;
