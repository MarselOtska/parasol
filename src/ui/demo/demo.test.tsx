import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { GuestPhone } from './GuestPhone';
import { ParasolProvider } from './ParasolProvider';
import { WaiterPhone } from './WaiterPhone';

const renderDemo = () =>
  render(
    <ParasolProvider>
      <GuestPhone />
      <WaiterPhone />
    </ParasolProvider>,
  );

describe('live demo: guest phone to waiter phone', () => {
  it('sends an order from sunbed 14 into the front-row queue with the right total', async () => {
    const user = userEvent.setup();
    renderDemo();

    await user.click(screen.getByRole('button', { name: 'Add one Freddo espresso' }));
    await user.click(screen.getByRole('button', { name: 'Add one Freddo espresso' }));
    await user.click(screen.getByRole('button', { name: /Send 2 to sunbed 14/ }));

    expect(screen.getByRole('status')).toHaveTextContent('Order sent');
    const queue = screen.getByRole('list', { name: 'Open requests, oldest first' });
    expect(within(queue).getByText('No. 14')).toBeInTheDocument();
    expect(within(queue).getByText(/€9.00 · Retail receipt/)).toBeInTheDocument();
  });

  it('refuses a second call inside the cooldown and explains when to retry', async () => {
    const user = userEvent.setup();
    renderDemo();

    await user.click(screen.getByRole('button', { name: /Call waiter/ }));
    await user.click(screen.getByRole('button', { name: /Bill, please/ }));

    expect(screen.getByRole('status')).toHaveTextContent(/You can send another in \d+ s/);
  });

  it('lets the waiter freeze the sunbed and walk a request to served', async () => {
    const user = userEvent.setup();
    renderDemo();

    await user.click(screen.getByRole('button', { name: /Call waiter/ }));
    const ticket = () => screen.getByText('No. 14').closest('li') as HTMLElement;
    await user.click(within(ticket()).getByRole('button', { name: /On my way/ }));
    await user.click(within(ticket()).getByRole('button', { name: /Served/ }));
    const queue = screen.getByRole('list', { name: 'Open requests, oldest first' });
    expect(within(queue).queryByText('No. 14')).not.toBeInTheDocument();

    await user.click(screen.getByRole('checkbox', { name: /Freeze sunbed 14/ }));
    await user.click(screen.getByRole('button', { name: /Call waiter/ }));
    expect(screen.getByRole('status')).toHaveTextContent(/paused requests/);
  });

  it('switches the menu language', async () => {
    const user = userEvent.setup();
    renderDemo();
    await user.selectOptions(screen.getByRole('combobox', { name: 'Menu language' }), 'de');
    await user.click(screen.getByRole('tab', { name: 'Food' }));
    expect(screen.getByText('Gegrillter Oktopus')).toBeInTheDocument();
  });
});
