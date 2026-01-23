import User from "./User";
import UserClass from "./UserClass";
import React from "react";
import UserContext from "../../utils/UserContext";


//  Functional Component

// const About = () => {
//     return (
//         <div>
//             <h1>About Us</h1>
//             <h3>This is Namaste React.</h3>
//             {/* <User name={"Pokhara Foods"}/> */}
//             <UserClass name = {"Pokhara Foods C"}/>
//         </div>
//     )
// }


// Class Based Component

class About extends React.Component{
    constructor(props){
        super(props);
    
    }

    componentDidMount(){
        
    }

    render(){
       
        return(
            <div>
             <h1>About Us</h1>
             <h3>This is Namaste React.</h3>
             <UserClass name = {"Pokhara Foods C"}/>
             <UserContext.Consumer>
                {({loggedInUser}) => <h2 className="font-bold">user: {loggedInUser}</h2> }
             </UserContext.Consumer>
         </div>
        )
    }
}

export default About;