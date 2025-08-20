import './Contact.css'
import ContactContent from "./Contact_Content/Contact.Content";
import ContactForm from "./Contact_Form/Contact-Form";

export default function Contact () {
    return (
        <div className='contact'>

            <div className='head-contact-box'>
                <span>تماس با ما</span>
                <h1>با ما تماس بگیرید</h1>
            </div>

            <div className='contact-location'>
                <img src='location.png' />
            </div>

            <div className='contact-info'>

                <div className='container-contact__section'>
                    <ContactContent />
                    <ContactContent />
                    <ContactContent />
                </div>

                    <ContactForm />
            </div>


        </div>
    )
}