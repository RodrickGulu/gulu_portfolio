import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  document.body.className = '';
});

test('renders portfolio content and contact links', () => {
  render(<App />);

  expect(screen.getAllByText('Rodrick Gulu')).toHaveLength(2);
  expect(screen.getByRole('img', { name: 'Rodrick Gulu profile logo' })).toHaveAttribute(
    'src',
    '/resources/Friendly Office Selfie.png'
  );
  expect(
    screen.getByRole('heading', {
      name: 'Designing elegant digital experiences that feel as good as they work.',
    })
  ).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Selected work.' })).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Let’s build something meaningful together.' })
  ).toBeInTheDocument();

  const contactLinks = screen.getByRole('heading', { name: 'Let’s build something meaningful together.' })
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

  expect(screen.getByRole('heading', { name: 'Glaucoma AI Detection' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Retinal Image Classifier' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'AI / Healthcare' }));

  expect(screen.getByRole('heading', { name: 'Glaucoma AI Detection' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Retinal Image Classifier' })).not.toBeInTheDocument();
});

test('toggles and persists the theme', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));

  expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument();
  expect(document.body).toHaveClass('dark', 'premium');
  expect(localStorage.getItem('theme')).toBe('dark');
});
