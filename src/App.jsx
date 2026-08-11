import React, {useState} from "react";
import Intro from './Intro';
import About from './About';
import Github from "./GIthub";
import Project from './Project';
import ProjectsOther from "./Project_Other";
import SidebarNav from "./SidebarNav";
import "./App.css";



function App(){
    const [language, setLanguage] = useState("en");

    const toggleLanguage = () =>{
        setLanguage((prevLanguage) =>
        prevLanguage === "en" ? "ja" : "en"
     ); 
    };
    return(
        <div>
            <div className="language-switch">
            <button onClick={toggleLanguage}>
                {language === "en" ? "日本語" : "English"}
            </button>
            </div>
        <div className="App">
            <div id="content">
            <Intro language={language} />
            <About language={language} />
            <Github language={language} />
            <Project language={language} />
            <ProjectsOther language={language} />
            </div>
            <SidebarNav language={language} />
        </div>
        </div>
    )
};

export default App;