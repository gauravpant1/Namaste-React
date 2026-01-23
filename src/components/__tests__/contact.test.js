
import { render, screen } from "@testing-library/react";
import Contact from "../Contact";


test("Contact component should render contact page ", () => {

   render( <Contact/>);

   const name = screen.getByPlaceholderText("Your name")

   expect(name).toBeInTheDocument();

})