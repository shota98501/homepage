import React,{useState}from "react";
import FadeinSection from './FadeinSection';
import './About.css'

function About ()  {
    const [setState] = useState({
        expanded: true,
        activeKey: "1"
    });

    const handleChange =(eventKey) =>{
        setState({
            activeKey: eventKey
        })
    }

    const one = (
        <p>
            I am a Data Scientest working in Japan
        </p>

    );

    const two =(
        <p>
            Outside of work, Im interseted in analysising data from Kaggle or other sites.
            I also like to play video games and read books
        </p>
    );

    const desc_items = [one, two];

    const tech_stack =[
        "Python",
        "Oracle SQL",
        "Postgresql",
        "Data Analysis",
        "Machine Learning",
        "React",
        "HTML & CSS",
    ];

    const tech_items = tech_stack.map(stack => <li>{stack}</li>);

    return(
        <div 
        id="about"
        onChange={handleChange}
        >
        <FadeinSection>
            <div className="section-header">
                <span className="section-title">/ who am i</span>    
            </div>
            <div className="about-content">
                <div className="about-description">
                {[one]}
                {"Here are some technologies and skills I have been working with:"}
                <ul className="tech-stack">
                    {tech_stack.map(function(tech_items, i){
                        return(
                            <FadeinSection delay={'${i + 1}00ms'}>
                                <li>{tech_items}</li>
                            </FadeinSection>
                        );
                    })}
                </ul>
                {[two]}
                </div>
            </div>
        </FadeinSection>
        </div>
    );

    
}

export default About;