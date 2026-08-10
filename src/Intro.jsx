import React, { useState } from "react";
import TypeWriter from './TypeWriter';
import EmailIcon from '@mui/icons-material/Email';
import FadeinSection from './FadeinSection';
import "./Intro.css";



function Intro ()  {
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
            <div className="intro-title">I like to analyze datas </div>
            <div className="intro-subtitle">
              I`m a Data Scientest based in Tokyo
            </div>
            <div className="intro-contact">
            <a 
            href="mailto:ak.st98501@gmail.com">
            <EmailIcon></EmailIcon>
            {"Text me"}
            </a>
            </div>
            </FadeinSection>
        </div>
    )

}

export default Intro;
