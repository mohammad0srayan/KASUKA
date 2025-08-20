import './Services_Box.css'
import Boxs from "./Boxs_Services/Boxs";

export default function ServicesBox () {
    return(
        <div className='services-box__container'>
            <div className='head-services-box'>
                <span>خدمات</span>
                <h1>خدمات ما را بررسی کنید</h1>
            </div>

            <div className='services-box__service'>
                <Boxs />
                <Boxs />
                <Boxs />
                <Boxs />
                <Boxs />
                <Boxs />
            </div>
        </div>
    )
}