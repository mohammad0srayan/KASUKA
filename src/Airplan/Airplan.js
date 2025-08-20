import './Airplan.css'
import BoxAir from "./Box_Airplan/Box-Air";

export default function Airplan () {
    return(
        <div className="airplan">
            <div className='airplan-img'>
                <img src='airplan.png' />
            </div>

            <div className='airplan-content'>
                <h1>شایسته ترین لذت را به هر حال ارائه می دهد</h1>
                <p>خود درد ممکن است درد زیادی باشد ، اما دلیل اصلی آن درد است ، اما من به آن زمان می دهم تا مانند<br />
                 یک درد و درد بزرگ در آن فرو برود. درد مقصر است</p>

                <div className='airplan-content__box'>
                    <BoxAir />
                    <BoxAir />
                    <BoxAir />
                    <BoxAir />
                </div>

            </div>

        </div>
    )
}