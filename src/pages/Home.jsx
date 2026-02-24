import Header from "../components/Header";
import Main from "../components/Main";
import '../style/pages/Home.css';

const Home = () => {
    return (  
        <div className="container__home">
            <Header />
            <Main />
        </div>
    );
}
 
export default Home;