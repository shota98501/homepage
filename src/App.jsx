import React from "react";
import Intro from './Intro';
import About from './About';
import Github from "./GIthub";
import Project from './Project';
import ProjectsOther from "./Project_Other";
import SidebarNav from "./SidebarNav";
import "./App.css";



function App(){
    return(
        <div className="App">
            <div id="content">
            <Intro></Intro>
            <About></About>
            <Github></Github>
            <Project></Project>
            <ProjectsOther></ProjectsOther>
            </div>
            <SidebarNav />
        </div>
    )
};

export default App;