import React from "react";
import containers from '../assets/containers.png';
import '../styles.css';


const MyElement = ({ children }) => (
        <div className = "box">
             <img src={containers} className="icon" width="200" height="auto" alt="containers" />
            <div>{children}</div>
        </div>
);

export default MyElement;