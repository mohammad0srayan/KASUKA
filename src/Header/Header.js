import './Header.css'

export default function Header () {
    return (
        <header className='header-site'>
            <h1>KASUKA<img className='logo' src='logo.png' /></h1>

            <ul>
                <li><a className='active' href='#'>خانه</a></li>
                <li><a href='#'>درباره ما</a></li>
                <li><a href='#'>خدمات</a></li>
                <li><a href='#'>نمونه کارها</a></li>
                <li><a href='#'>تیم</a></li>
                <li><a className='chevron' href='#'>لیست کشویی<ion-icon name="chevron-down-outline"></ion-icon></a></li>
                <li><a href='#'>تماس با ما</a></li>
            </ul>

            <div>
                <button>شروع</button>
            </div>
        </header>
    )
}