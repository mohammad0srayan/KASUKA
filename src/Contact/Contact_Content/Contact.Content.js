import './Contact-Content.css'

export default function ContactContent () {
    return (
        <div className='contact-content'>
            <span className='contact-icon'><ion-icon name="cube-outline"></ion-icon></span>
            <div className='content-contact__container'>
                <h1>مکان:</h1>
                <p>تهران خیابان آزادی</p>
            </div>
        </div>
    )
}