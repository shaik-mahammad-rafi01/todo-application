import TodoScreen from "./TodoScreen";
import { render, screen } from "@testing-library/react-native";
describe("TodoScreen test cases" , ()=>{
    test("It should render the component properly" ,()=>{
        render(<TodoScreen />)
        expect(screen.getByText("ToDo Application")).toBeTruthy()
    })
})