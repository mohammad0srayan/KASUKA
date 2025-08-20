import './Contact-form.css'

export default function ContactForm () {
    return (
        <div className='form'>

            <form className='form-container'>

                <div className='box-input__head'>
                    <input type='text' placeholder='نام' />
                    <input type='email' placeholder='ایمیل' />
                </div>

                <div className='box-input__head'>
                    <input type='text' placeholder='عنوان' />
                </div>

                <div className='box-input__head'>
                    <textarea placeholder='پیام'></textarea>
                </div>

                <div className='form-btn'>
                    <button>ارسال پیام</button>
                </div>

            </form>
        </div>
    )
}