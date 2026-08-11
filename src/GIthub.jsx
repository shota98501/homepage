import React from 'react';
import FadeinSection from './FadeinSection';
import { GitHubCalendar } from 'react-github-calendar';
import './Github.css'

function Github() {
    return(
        <div
        id="github"
        >
        <FadeinSection>
            <div className='section-header'>
                <span className="section-title">/ My Work Pace </span> 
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