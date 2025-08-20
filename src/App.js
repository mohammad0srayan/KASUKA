import logo from './logo.svg';
import Header from './Header/Header'
import Main from './Main/Main';
import Section from './Section/Section';
import './App.css';
import Space from "./Space/Space";
import Work from "./Work/Work";
import Airplan from "./Airplan/Airplan";
import Peaple from "./Peaple/Peaple";
import Team from "./Team/Team";
import Contact from "./Contact/Contact";
import Footer from "./Footer/Footer";

function App() {
  return (
    <div>

        <div className='scroller'>
            <span><ion-icon name="chevron-down-outline"></ion-icon></span>
        </div>

        <Header />
        <Main />
        <Section />

        <Space />

        <section className='work-sample__container'>
            <Work />

            <Airplan />
        </section>

        <Peaple />

        <Team />

        <Contact />

        <Footer />
    </div>
  );
}

export default App;
