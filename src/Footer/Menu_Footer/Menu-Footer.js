import './Menu-Footer.css'

export default function FooterMenu () {
    return (
        <div className='menu-footer'>
            <ul>
                <h2>لینک های مفید</h2>
                <li><span><ion-icon name="chevron-forward-outline"></ion-icon></span>خانه</li>
                <li><span><ion-icon name="chevron-forward-outline"></ion-icon></span>درباره ی ما</li>
                <li><span><ion-icon name="chevron-forward-outline"></ion-icon></span>خدمات</li>
                <li><span><ion-icon name="chevron-forward-outline"></ion-icon></span>شرایط استفاده از خدمات</li>
                <li><span><ion-icon name="chevron-forward-outline"></ion-icon></span>سیاست حفظ حریم خصوصی</li>
            </ul>

            <ul>
                <h2>خدمات ما</h2>
                <li><span><ion-icon name="chevron-forward-outline"></ion-icon></span>طراحی وب سایت</li>
                <li><span><ion-icon name="chevron-forward-outline"></ion-icon></span>توسعه وب</li>
                <li><span><ion-icon name="chevron-forward-outline"></ion-icon></span>مدیریت تولید</li>
                <li><span><ion-icon name="chevron-forward-outline"></ion-icon></span>بازار یابی</li>
                <li><span><ion-icon name="chevron-forward-outline"></ion-icon></span>طراحی گرافیک</li>
            </ul>
        </div>
    )
}