import './Footer.css'
import TitleFooter from "./Title/Title";
import FooterMenu from "./Menu_Footer/Menu-Footer";
import FormFooter from "./Form_Footer/Form-Footer";

export default function Footer () {
    return (
        <div className='footer'>
            <div className='footer-items'>
                <TitleFooter />

                <FooterMenu />

                <FormFooter />
            </div>
        </div>
    )
}