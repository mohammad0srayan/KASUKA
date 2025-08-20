import './About.css'
import ContentBox from "./Content/Content";
import Slider from "./Slider/Slider";

export default function About () {
    return (
        <div className='about-container'>
            <div className='about'>
                <div className='about-content'>
                    <h1>شرکت دیجیتال کاسوکا</h1>
                    <p>
                        شرکت دیجیتال مارکتینگ نوآد به عنوان شرکتی پیشرو در صنعت دیجیتال مارکتینگ ایران در تلاش است تا با بهره گیری از دانش فنی روز و ارایه راهکارهای نوین بازاریابی و برندینگ، با پیشرفت کسب و کارهای داخلی نقش مهمی در شکوفایی اقتصادی ایران ایفا نماید و با تثبیت نام نوآد به عنوان تخصصی ترین برند دیجیتال مارکتینگ در ایران و گسترش نام آن در بازارهای جهانی به صادرات خدمات مبتنی بر تکنولوژی های نوین گام بردارد. نوآد پیشرفت خود در طول یک دهه فعالیت را مرهون شفافیت، انسجام و پایبندی به نتایج پیش بینی شده مشتریان خود می داند. سرمایه گذاری روی تکنولوژی های نوین، کیفیت و نوآوری، پایبندی به تعهدات، رضایتمندی و وفاداری مشتریان، نیروی انسانی متمرکز و پویا از ارزش های ذاتی نوآد می باشند.
                    </p>

                    <ContentBox />
                    <ContentBox />
                    <ContentBox />

                    <p>
                        خدمات نوآد در جهت یکپارچه سازی تمامی فعالیت های یک کسب و کار از مرحله ورود به بازار، ساخت، گسترش و ایجاد تصویری یکپاچه از برند، دیجیتال مارکتینگ، افزایش مزیت رقابتی و سهم بازار تا مراحل پس از فروش و ایجاد وفاداری در مشتریان یک برند ارایه می گردد.
                    </p>
                </div>

                <div className='about-img'>
                    <img src='about.jpg' />
                </div>

            </div>

            <div className='main-slider'>
                <Slider />
                <Slider />
                <Slider />
                <Slider />
                <Slider />
                <Slider />
                <Slider />
                <Slider />
            </div>

            <div className='btn-slider'>
                <button></button>
                <button className='active'></button>
                <button></button>
                <button></button>
                <button></button>
            </div>

        </div>
    )
}