import './Section.css'
import About from "../About/About";
import Services from "../Services/Services";

export default function Section () {
    return(
        <div className='section'>
            <About />

            <Services />
        </div>
    )
}