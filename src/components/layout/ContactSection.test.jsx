import { render, screen } from '@testing-library/react';
import ContactSection from './ContactSection';

it('links email, LinkedIn and WhatsApp', () => {
  render(<ContactSection side="civil" title="Let’s talk" intro="Hi" />);
  expect(screen.getByRole('link', { name: /midhunkmanoj99@gmail.com/i })).toHaveAttribute('href', 'mailto:midhunkmanoj99@gmail.com');
  expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/www\.linkedin\.com/));
  expect(screen.getByRole('link', { name: /whatsapp/i })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/api\.whatsapp\.com/));
  expect(screen.getByRole('button', { name: /copy email/i })).toBeInTheDocument();
  expect(document.getElementById('contact')).toBeInTheDocument();
});
