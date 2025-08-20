import './Title.css'

export default function TitleFooter () {
    return(
        <div className='title-footer'>
            <h1>KASUKA<img src='logo.png' /></h1>

            <ul className='location-footer'>
                <li>تهران خیابان آزادی</li>
                <li>تلفن: 0915123456</li>
                <li>ایمیل: info@example.com</li>
            </ul>

            <div className='icon-footer'>
                <a href='#'><ion-icon name="logo-linkedin"></ion-icon></a>
                <a href='#'><ion-icon name="logo-skype"></ion-icon></a>
                <a href='#'><ion-icon name="logo-instagram"></ion-icon></a>
                <a href='#'><ion-icon name="logo-facebook"></ion-icon></a>
                <a href='#'><ion-icon name="logo-twitter"></ion-icon></a>
            </div>
        </div>
    )
}