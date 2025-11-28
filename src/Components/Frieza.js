import React, {Component} from 'react';
import frieza from '../assets/frieza.png'
import HandleClick from "./HandleClick";

class Frieza extends Component {


    render() {

        const {state, clickHandler} = this.props;



        return (
            <div className={`col ${state}`}>
                <img onClick={clickHandler} src={frieza} alt="frieza" height="600px"/>
            </div>
        );
    }
}

export default HandleClick(Frieza, );