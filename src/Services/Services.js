import './Services.css'
import ServicesContent from "./Services_Content/Services-Content";
import ServicesBox from "./Services_Box/Services_Box";
import Space from "../Space/Space";

export default function Services () {
    return(
        <div className='services'>
            <div className='services__container'>

                <div className='services-img'>
                    <img src='services.png' alt='services img' />
                </div>


                <div className='content-services'>
                    <ServicesContent />
                    <ServicesContent />
                    <ServicesContent />
                    <ServicesContent />
                </div>

            </div>

            <ServicesBox />

        </div>
    )
}