import React from 'react'

const Speech = () => {
    const text="Yengaaaaaaa koomapattiii vaaangaa";
    const Speak=()=>{
        const voice=new SpeechSynthesisUtterance(text);
        speechSynthesis.speak(voice);
    }
  return (
    <div>
      <button onClick={Speak}>Speak</button>
    </div>
  )
}

export default Speech
