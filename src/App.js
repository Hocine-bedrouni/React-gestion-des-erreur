import './App.css';
import Vegeta from "./Components/Vegeta";
import Goku from "./Components/Goku";
import Frieza from "./Components/Frieza";
import ErrorBoundary from "./Components/ErrorBoundary";

function App() {
    return (
        <div className="container text-center ">
            <h1>Cliquez sur les gentils</h1>
            <div className="row px-auto">
                <ErrorBoundary>
                    <Vegeta/>
                </ErrorBoundary>
                <ErrorBoundary>
                    <Goku/>
                </ErrorBoundary>
                <ErrorBoundary>
                    <Frieza/>
                </ErrorBoundary>
            </div>
        </div>
    );
}

export default App;
