import React from "react"
import "./Header.css"

function Header(props: any){
    return (

        <div className="site-bar">
            <h1 className="site-title">{props.name}</h1>
            <p className="subtitle">{props.subtitle}</p>
            <p>{props.children}</p>
        </div>

        
    )
}

export default Header