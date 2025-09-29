import React from 'react'

const Environment = () => {
    const api=process.env.REACT_APP_API_KEY;
    const oviyaApi=process.env.REACT_APP_OVIYA_API_KEY;
    const theme=process.env.REACT_APP_THEME;

  return (
    <>
        <style>
            {`
                .dark{
                    background-color:red;
                }
            
            .light{
                background-color:yellow;
            }
       ` }
        </style>
      <h1>Environmental Variable</h1>
      <p>API URL:{api}</p>
      <p>Oviya API URL:{oviyaApi}</p>
    <div className={theme === "light" ? "light" : "dark"}>
  {theme === "light" ? "light" : "dark"}
</div>
    </>
  )
}

export default Environment
