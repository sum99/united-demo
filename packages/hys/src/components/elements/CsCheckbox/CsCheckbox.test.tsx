import { fireEvent, render, screen } from '@testing-library/react';
import { fn } from '@vitest/spy';
import CsCheckbox from './CsCheckbox';

describe('CsCheckbox', () => {
  it('renders the checkbox', () => {
    render(<CsCheckbox/>);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toBeInTheDocument();
  });

  it('calls the onChange callback when the checkbox is clicked', () => {
    const handleChange = fn();
    render(<CsCheckbox onChange={handleChange}/>);
    const checkboxElement: HTMLInputElement = screen.getByRole('checkbox');

    console.log(checkboxElement.value);

    fireEvent.click(checkboxElement);
    expect(handleChange).toHaveBeenCalledTimes(1);

    console.log(checkboxElement.value);

    // expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({ target: { checked: true } }));
  });
});
