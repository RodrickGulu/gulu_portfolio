import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  document.body.className = '';
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: jest.fn().mockReturnValue({ matches: false }),
  });
});

test('renders portfolio content and contact links', () => {
  const { container } = render(<App />);

  expect(screen.getAllByText('Rodrick Gulu')).toHaveLength(2);
  expect(
    within(screen.getByRole('banner')).getByRole('img', { name: 'RG logo' })
  ).toHaveAttribute('src', '/logo192.png');
  expect(screen.getByRole('img', { name: 'Rodrick Gulu' })).toHaveAttribute(
    'src',
    '/resources/Friendly Office Selfie.png'
  );
  expect(
    within(container.querySelector('.profile-card')).getByRole('img', { name: 'RG logo' })
  ).toHaveAttribute('src', '/logo192.png');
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

test('previews the CV in a dialog and closes it with Escape or backdrop click', () => {
  render(<App />);

  const previewButton = screen.getByRole('button', { name: 'Preview CV' });
  expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute(
    'href',
    '/Rodrick_Gulu_CV.pdf'
  );

  fireEvent.click(previewButton);

  const dialog = screen.getByRole('dialog', { name: 'CV Preview' });
  expect(document.body).toHaveClass('cv-preview-open');
  expect(screen.getByTitle('Rodrick Gulu CV preview')).toHaveAttribute(
    'src',
    '/Rodrick_Gulu_CV.pdf'
  );
  expect(within(dialog).getByRole('link', { name: 'Download CV' })).toHaveAttribute(
    'download'
  );

  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.queryByRole('dialog', { name: 'CV Preview' })).not.toBeInTheDocument();
  expect(document.body).not.toHaveClass('cv-preview-open');

  fireEvent.click(previewButton);
  fireEvent.click(screen.getByRole('dialog', { name: 'CV Preview' }).parentElement);
  expect(screen.queryByRole('dialog', { name: 'CV Preview' })).not.toBeInTheDocument();
  expect(document.body).not.toHaveClass('cv-preview-open');
});

test('opens the compact navigation and closes it with Escape or a link', () => {
  render(<App />);

  const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });
  const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
  expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  expect(navigation).not.toHaveClass('navbar__nav--open');

  fireEvent.click(menuButton);
  expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute(
    'aria-expanded',
    'true'
  );
  expect(navigation).toHaveClass('navbar__nav--open');

  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute(
    'aria-expanded',
    'false'
  );
  expect(navigation).not.toHaveClass('navbar__nav--open');

  fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
  fireEvent.click(within(navigation).getByRole('link', { name: 'Projects' }));
  expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute(
    'aria-expanded',
    'false'
  );
  expect(navigation).not.toHaveClass('navbar__nav--open');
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

test('uses the system dark preference when no theme has been saved', () => {
  window.matchMedia.mockReturnValue({ matches: true });

  render(<App />);

  expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument();
  expect(document.body).toHaveClass('dark', 'premium');
});

test('uses a saved theme instead of the system preference', () => {
  localStorage.setItem('theme', 'light');
  window.matchMedia.mockReturnValue({ matches: true });

  render(<App />);

  expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument();
  expect(document.body).not.toHaveClass('dark', 'premium');
});
