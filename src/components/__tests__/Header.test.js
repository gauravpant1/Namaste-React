import { Provider } from "react-redux";
import Header from "../Header";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import appStore from "../../../utils/appStore"

it("should load header with login btn", ()=>{
    render(<BrowserRouter>
    <Provider store={appStore}>
    <Header/>
    </Provider>
    </BrowserRouter>
);

    const loginBtn = screen.getByRole("button");
    expect(loginBtn).toBeInTheDocument();
})