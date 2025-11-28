import React, {Component} from 'react';
import vegeta from '../assets/vegeta.png'
import HandleClick from "./HandleClick";
class Vegeta extends Component {


    render() {
        const {state, clickHandler} = this.props;

        return (
            <div className={`col ${state}`}>
                <img onClick={clickHandler} src={vegeta} alt="vegeta" height="600px"/>
            </div>
        );
    }
}

export default HandleClick(Vegeta);