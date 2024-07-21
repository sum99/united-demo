import { describe, expect } from 'vitest';
import {
  act, render, renderHook, screen,
} from '@testing-library/react';
import { useForm } from 'react-hook-form';
import GTextField from './GTextField';

describe('GTextField', () => {
  const {
    result: {
      current: {
        control,
        setValue,
        watch,
      },
    },
  }: any = renderHook(useForm as any);

  it('renders the text field with the provided label', () => {
    render(<GTextField label="Name" control={control}/>);
    const textFieldElement: HTMLInputElement = screen.getByText('Name');

    expect(textFieldElement)
      .toBeInTheDocument();
  });

  it('allows entering text into the text field', async () => {
    const { getByRole } = render(<GTextField name={'test-change'} label="Name" control={control}
                                               value={'old value'}/>);

    act(() => setValue('test-change', 'new value'));

    expect(getByRole('textbox'))
      .toBeInTheDocument();
    expect(getByRole('textbox')?.value).toBe('new value');
  });
});
