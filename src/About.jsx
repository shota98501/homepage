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
            I am an engineer based in Japan with a strong interest in data analytics and data science.
        </p>

    );

    const two =(
        <p>
            Outside of work, I enjoy analyzing datasets from Kaggle and building data analytics projects. 
            I also enjoy video games and reading.
        </p>
    );

    const desc_items = [one, two];

    const tech_stack =[
        "Python",
        "SQL",
        "PostgreSQL",
        "Pandas",
        "Power BI",
        "Data Analysis",
        "ML",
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