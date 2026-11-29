import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  document.body.className = '';
});

test('renders portfolio content and contact links', () => {
  render(<App />);

  expect(screen.getAllByText('Rodrick Gulu')).toHaveLength(2);
  expect(screen.getByRole('img', { name: 'Rodrick Gulu' })).toHaveAttribute(
    'src',
    '/resources/Friendly Office Selfie.png'
  );
  expect(screen.getByRole('img', { name: 'RG logo' })).toHaveAttribute(
    'src',
    '/logo192.png'
  );
  expect(
    screen.getByRole('heading', {
      name: 'I build web apps and AI systems that work in the real world.',
    })
  ).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Selected work.' })).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Have a project in mind? Let’s talk.' })
  ).toBeInTheDocument();

  const contactLinks = screen.getByRole('heading', { name: 'Have a project in mind? Let’s talk.' })
    .parentElement;
  expect(within(contactLinks).getByRole('link', { name: 'Email' })).toHaveAttribute(
    'href',
    'mailto:rodrickgulu13@gmail.com'
  );
  expect(within(contactLinks).getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/RodrickGulu'
  );
});

test('filters projects by category', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'GlaucoVision' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Retinal Image Classifier' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Web Development' }));

  expect(screen.getByRole('heading', { name: 'Hit After Hit Studio Website' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'GlaucoVision' })).not.toBeInTheDocument();
});

test('toggles and persists the theme', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));

  expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument();
  expect(document.body).toHaveClass('dark', 'premium');
  expect(localStorage.getItem('theme')).toBe('dark');
});
