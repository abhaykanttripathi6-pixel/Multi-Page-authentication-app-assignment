import { render, screen } from "@testing-library/react";
import SalaryCounter from "../components/SalaryCounter";
import userEvent from "@testing-library/user-event";

describe('Salary Counter', () => {
    test('render initial UI', () => {
        render(<SalaryCounter value={0} onChange={jest.fn()} />);

        expect(screen.getByText('Salary')).toBeInTheDocument();
        expect(screen.getByText(0)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: '–' })).toBeInTheDocument();
    })

    test('click on increment button', async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(<SalaryCounter value={0} onChange={handleChange} />);
        
        await user.click(screen.getByRole('button', {name: '+'}));
        
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenCalledWith(1000);
    })

    test('click on decrement button', async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(<SalaryCounter value={1000} onChange={handleChange} />);
        
        await user.click(screen.getByRole('button', {name: '–'}));
        
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenCalledWith(0);
    })

    test('decrement not below 0', async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(<SalaryCounter value={0} onChange={handleChange} />);

        await user.click(screen.getByRole('button', {name: '–'}));

        expect(handleChange).not.toHaveBeenCalled();

    })

    test('increment not above 150000', async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(<SalaryCounter value={150000} onChange={handleChange} />);

        await user.click(screen.getByRole('button', {name: '+'}));

        expect(handleChange).not.toHaveBeenCalled();
    });

    test('matches snapshot', () => {
      const {container} = render(<SalaryCounter value={0} onChange={jest.fn()} />);

      expect(container).toMatchSnapshot();
    })
    

})
