import React, {useState} from "react";
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import FadeinSection from './FadeinSection';
import "./Project.css"
import ExternalLinks from './ExternalLinks';

function Projects (){
    const [setState] = useState({
        expanded: true,
        activeKey: "1",
    });

    const handleChange = (eventKey) =>
    setState({
        activeKey: eventKey
    });
    
    const projects ={
        "ChocolateSales":{
            title: "Chocolate Sales",
            githublink: "https://github.com/shota98501/workspace/tree/main/Project/2026/End/Chocolate_Sales_2022_2023_end/Data_Analysis",
            kagglelink: "https://www.kaggle.com/code/shotasakuma/chocolate-sales"
        },
        "RetailSalesSQL":{
            title:"Retail Sales SQL",
            githublink: "https://github.com/shota98501/workspace/tree/main/Project/2026/End/retail_sales_dataset_end/Data_Analysis",
            kagglelink:"https://www.kaggle.com/code/shotasakuma/retail-sales-sql"
        },
        "RetailSalesPython":{
            title:"Retail Sales Python",
            githublink: "https://github.com/shota98501/workspace/tree/main/Project/2026/End/retail_sales_dataset_end/Data_Analysis",
            kagglelink:"https://www.kaggle.com/code/shotasakuma/retail-sales-python"
        },
    };

    return(
        <div
        onChange={handleChange}
    >
        <div id="projects">
            <div className="section-header ">
                <span className="section-title">/ Kaggle_Project</span>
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
                                 dataLink={projects[key]["kagglelink"]}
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

export default Projects;