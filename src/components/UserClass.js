import React from "react";

class UserClass extends React.Component{
    constructor(props){
        super(props);

        this.state = {
            userInfo:{
                name: "ggg",
                location: "---"
            }
            // count:0,
            // count2:2
        }

         
    }

     async componentDidMount(){
        const data = await fetch("https://api.github.com/users/gauravpant1");
        const json = await data.json();
        console.log(json);

            this.setState({
              userInfo: json
        })
    }
    
        
    
    render(){
        // const {name} = this.props;
        // const {count, count2} = this.state;

        const {name, location} = this.state.userInfo;
          
        return (
            <div className ="user-card">


                 {/* <h3>count = {count}</h3>
                <h3>count2 = {count2}</h3> */}
                {/* <button onClick={() => {
                    this.setState({
                       count: count + 1,
                       count2: count2 + 2
                    })
                }}>Increase Count</button> */}
            <h2>Name: {name}</h2>
            <h3>Location: {location}</h3>
            <h3>Contact: 9801234567</h3>
        </div>
        )
    }
}

export default UserClass;