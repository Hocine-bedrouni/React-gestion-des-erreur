import {Component} from "react";

const HandleClick = (WrappedComponent) => {

    class HandleClick extends Component {
        state = {
            bg : ""
        }

        handleClick= () => {
            if (WrappedComponent.name === 'Frieza') {
                this.setState({
                    bg: "bg-warning"
                })
            } else {
                this.setState({
                    bg: "bg-success"
                })
            }


        }

        render() {
            if(this.state.bg === 'bg-warning') {
                throw new Error();
            }
            return <WrappedComponent clickHandler={this.handleClick} state={this.state.bg} />
        }
    }

    return HandleClick;


}

export default HandleClick;
