import { useRouteError } from "react-router";
const Error = () => {
    const err = useRouteError();
    return (
        <div><h2>Oops... Something went wrong.</h2>
        <h4> {err.data} </h4>
        <h4> {err.status} : {err.statusText} </h4>
        </div>
        
    )
}

export default Error;