import { sum } from "../sum";

test("Sum func should calculate the sum of two numbers ", ()=>{

    const result = sum(12,7);
    expect(result).toBe(19);
})