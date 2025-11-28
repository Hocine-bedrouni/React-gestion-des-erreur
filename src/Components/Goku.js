import React, {Component} from 'react';
import goku from '../assets/Goku.png'
import HandleClick from "./HandleClick";
class Goku extends Component {


    render() {
        const {state, clickHandler} = this.props;
        return (
            <div className={`col ${state}`}>
                <img onClick={clickHandler} src={goku} alt="goku" height="600px"/>
            </div>
        );
    }
}

export default HandleClick(Goku);