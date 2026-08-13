import React from "react";
import {Sidenav} from "rsuite";
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import translations from "./Translations";
import "./SidebarNav.css";

const isMobile = window.innerWidth < 600;

function SidebarNav({language}){
    const t = translations[language].sidebar;

    const links = [
        <a href="#intro">
            {t.home}
        </a>,
        <a href="#about">
            {t.about}
        </a>,
        <a href="#github">
            {t.github}
        </a>,
        <a href="#projects">
            {t.projects}
        </a>,
    ];

    return(
        <div className="sidebar-nav">
            {!isMobile && (
                <Sidenav>
                    <Sidenav.Body>
                        <div className="sidebar-links">
                            {links.map((link, i) =>(
                                <div>{link}</div>
                            ))}
                        </div>
                    </Sidenav.Body>
                </Sidenav>
            )}
        <div className="sidebar-logos" href="/">
            <a href="mailto:ak.st98501@gmail.com">
               <EmailIcon style={{fontSize: 20}}></EmailIcon> 
            </a>
            <a href="https://github.com/shota98501">
               <GitHubIcon style={{fontSize: 20}}></GitHubIcon> 
            </a>
        </div>
        
        </div>
    );
}

export default SidebarNav;