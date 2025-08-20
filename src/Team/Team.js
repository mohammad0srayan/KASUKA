import './Team.css'
import TeamBox from "./Team_Box/Team-Box";

export default function Team () {
    return (
        <div className='team'>

            <div className='head-team-box'>
                <span>تیم</span>
                <h1>تیم ما را بررسی کنید</h1>
            </div>

            <div className='team-box-container'>
                <TeamBox />
                <TeamBox />
                <TeamBox />
                <TeamBox />
            </div>


        </div>
    )
}