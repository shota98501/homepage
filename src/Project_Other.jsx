import React, {useState} from "react";
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import FadeinSection from './FadeinSection';
import "./Project_Other.css"
import ExternalLinks from './ExternalLinks';
import translations from "./Translations";

function ProjectsOther ({language}){
    const t = translations[language].projects;
    const [setState] = useState({
        expanded: true,
        activeKey: "1",
    });

    const handleChange = (eventKey) =>
    setState({
        activeKey: eventKey
    });
    
    const projects ={
        "CryptoProject":{
            title: "Crypto Project",
            githublink: "https://github.com/shota98501/workspace/blob/main/Project/crypto_project/crypto_project(years).ipynb",
        },
    };

    return(
        <div
        onChange={handleChange}
    >
        <div id="projectsother">
            <div className="section-header ">
                <span className="section-title">
                    {t.title}
                </span>
            </div>
            <div className="project-container">
                <ul className="projects-grid">
                    {Object.keys(projects).map((key, i) =>(
                        <FadeinSection delay={`${i + 1}00ms`}>
                        <li className="projects-card">
                            <div classsName="card-header">
                                <div className="folder-icon">
                                    <FolderOpenIcon
                                    style={{fontSize: 35}}
                                    ></FolderOpenIcon>
                                </div>
                                <ExternalLinks
                                 githubLink={projects[key]["githublink"]}
                                 >
                                </ExternalLinks>
                            </div>
                            <div className="card-title">{key}</div>
                            <div className="card-desc">{projects[key]["desc"]}</div>
                            <div className="card-tech">{projects[key]["techstack"]}</div>
                        </li>
                        </FadeinSection>
                    ))}
                </ul>
            </div>
        </div>
        </div>
    );
}

export default ProjectsOther;