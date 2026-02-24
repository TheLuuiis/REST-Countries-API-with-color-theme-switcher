import Header from "../components/Header";
import Main from "../components/Main";
import '../style/pages/Home.css';

const Home = ({ theme, onToggleTheme }) => {
    return (  
        <div className="container__home">
            <Header theme={theme} onToggleTheme={onToggleTheme} />
            <Main />
        </div>
    );
}
 
export default Home;