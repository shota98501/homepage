import React from 'react';
import FadeinSection from './FadeinSection';
import { GitHubCalendar } from 'react-github-calendar';
import translations from "./Translations";
import './Github.css'

function Github({language}) {
    const t = translations[language].github;

    return(
        <div
        id="github"
        >
        <FadeinSection>
            <div className='section-header'>
                <span className="section-title">
                    {t.title}
                </span> 
            </div>
                    <GitHubCalendar
                    username="shota98501" 
                    blockSize={15}
                    blockMargin={5}
                    fontSize={16}
                />           
        </FadeinSection>
        </div>
    )
}

export default Github