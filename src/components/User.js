import { useState } from "react";

const User = ({name}) => {
    const [count] = useState(0);
    const [count2] = useState(2);
    return (
        <div className ="user-card">
            <h3>count = {count}</h3>
            <h3>count2 = {count2}</h3>
            <h2>{name}</h2>
            <h3>Location: Pokhara</h3>
            <h3>Contact: 9801234567</h3>
        </div>
    )
}

export default User;