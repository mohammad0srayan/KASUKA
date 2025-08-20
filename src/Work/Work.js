import './Work.css'
import Gallery from "./Gallery/Gallery";

export default function Work () {
    return (
        <div className='work-sample'>
            <div className='head-work-box'>
                <span>نمونه کارها</span>
                <h1>نمونه کارها ما را بررسی کنید</h1>
            </div>

            <div className='content-gallery'>
                <span className='active'>همه</span><span>همه</span><span>همه</span><span>همه</span>
            </div>

            <div className='gallery'>
                <Gallery /><Gallery /><Gallery /><Gallery /><Gallery /><Gallery /><Gallery /><Gallery /><Gallery />
            </div>
        </div>
    )
}