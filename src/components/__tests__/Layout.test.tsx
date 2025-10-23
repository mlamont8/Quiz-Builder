import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Layout from '../Layout';

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('Layout Component', () => {
  it('renders navigation with logo and title', () => {
    renderWithRouter(
      <Layout>
        <div>Test content</div>
      </Layout>
    );

    expect(screen.getByText('Quiz Builder')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Quiz Builder/ })).toHaveAttribute('href', '/');
  });

  it('renders navigation items', () => {
    renderWithRouter(
      <Layout>
        <div>Test content</div>
      </Layout>
    );

    expect(screen.getByRole('link', { name: /Dashboard/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Create Quiz/ })).toBeInTheDocument();
  });

  it('renders children content', () => {
    renderWithRouter(
      <Layout>
        <div data-testid="test-content">Test content</div>
      </Layout>
    );

    expect(screen.getByTestId('test-content')).toBeInTheDocument();
  });

  it('has correct navigation links', () => {
    renderWithRouter(
      <Layout>
        <div>Test content</div>
      </Layout>
    );

    const dashboardLink = screen.getByRole('link', { name: /Dashboard/ });
    const createQuizLink = screen.getByRole('link', { name: /Create Quiz/ });

    expect(dashboardLink).toHaveAttribute('href', '/');
    expect(createQuizLink).toHaveAttribute('href', '/builder');
  });

  it('applies active styles to current route', () => {
    // Mock useLocation to return dashboard route
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useLocation: () => ({
        pathname: '/',
      }),
    }));

    renderWithRouter(
      <Layout>
        <div>Test content</div>
      </Layout>
    );

    const dashboardLink = screen.getByRole('link', { name: /Dashboard/ });
    expect(dashboardLink).toHaveClass('text-blue-600', 'bg-blue-50');
  });

  it('renders with proper structure', () => {
    const { container } = renderWithRouter(
      <Layout>
        <div>Test content</div>
      </Layout>
    );

    // Check for main layout structure
    expect(container.querySelector('nav')).toBeInTheDocument();
    expect(container.querySelector('main')).toBeInTheDocument();
  });

  it('has responsive navigation', () => {
    const { container } = renderWithRouter(
      <Layout>
        <div>Test content</div>
      </Layout>
    );

    const navContainer = container.querySelector('.flex.justify-between.h-16');
    expect(navContainer).toBeInTheDocument();
  });

  it('renders icons for navigation items', () => {
    const { container } = renderWithRouter(
      <Layout>
        <div>Test content</div>
      </Layout>
    );

    // Check that icons are present (they would be SVG elements)
    const svgElements = container.querySelectorAll('svg');
    expect(svgElements.length).toBeGreaterThan(0);
  });

  it('applies correct styling classes', () => {
    const { container } = renderWithRouter(
      <Layout>
        <div>Test content</div>
      </Layout>
    );

    // Check for Tailwind classes
    expect(container.firstChild).toHaveClass('min-h-screen', 'bg-gray-50');
  });

  it('renders main content area with proper styling', () => {
    renderWithRouter(
      <Layout>
        <div data-testid="main-content">Main content</div>
      </Layout>
    );

    const main = screen.getByTestId('main-content').closest('main');
    expect(main).toHaveClass('max-w-7xl', 'mx-auto', 'py-6', 'px-4');
  });
});
