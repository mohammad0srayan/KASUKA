import './Main.css'
import Box from '../Main_Box/Box'

export default function Main () {
    return (
        <div className='main-section'>
            <div className='main-content'>
                <h1>راه حل های قدرتمند دیجیتال با<br />
                    <span>Kasuka</span>
                </h1>
                <p>ما تیمی از بازاریابان با استعداد دیجیتال هستیم</p>
            </div>
            <div className='box-container'>
                <Box />
                <Box />
                <Box />
                <Box />
                <Box />
            </div>
        </div>
    )
}