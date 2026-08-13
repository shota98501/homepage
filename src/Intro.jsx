import React, { useState } from "react";
import TypeWriter from './TypeWriter';
import EmailIcon from '@mui/icons-material/Email';
import FadeinSection from './FadeinSection';
import translations from "./Translations";
import "./Intro.css";



function Intro ({language})  {
  const t = translations[language].intro;
  
  const [setState] = useState({
    expanded: true,
    activeKey: "1",
    visible:true
});

const handleChange =(eventKey) =>{
    setState({
        activeKey: eventKey
    })
}

        return (
        <div 
        id="intro"
        onChange={handleChange}
        >
            <div className="Type">
            <h1>
            <TypeWriter text="Shota, Login" delay={100} />
            </h1>
            </div>
            <FadeinSection>
            <div className="intro-subtitle">
            {t.description}
            </div>
            <div className="intro-contact">
            <a 
            href="mailto:ak.st98501@gmail.com">
            <EmailIcon></EmailIcon>
            {t.contact}
            </a>
            </div>
            </FadeinSection>
        </div>
    )

}

export default Intro;
