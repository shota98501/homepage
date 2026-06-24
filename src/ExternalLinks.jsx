import React, {useState} from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import BookIcon from '@mui/icons-material/Book';

function ExternalLinks (props){
    const [setState] = useState({
        expanded: true,
        activeKey: "1",
    });

    const handleChange = (eventKey) =>
    setState({
        activeKey: eventKey
    });

    return(
        <div
            onChange={handleChange}
        >
        <span className="external-links">
            <a className="github-icon" href={props.githubLink}>
                <GitHubIcon
                 style={{
                    fontSize: 20,
                    color: "red"
                 }}
                 ></GitHubIcon>
            </a>
            <a className="gamming-icon" href={props.gammingLink}>
                <SportsEsportsIcon
                 style={{
                    fontSize: 20,
                    color: "red"
                 }}
                 ></SportsEsportsIcon>
            </a>
            <a className="reading-icon" href={props.readingLink}>
                <BookIcon
                 style={{
                    fontSize: 20,
                    color: "red"
                 }}
                 ></BookIcon>
            </a>

        </span>
        </div>
    )

    }
    
export default ExternalLinks;
