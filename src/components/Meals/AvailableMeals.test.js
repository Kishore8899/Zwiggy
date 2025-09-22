import { render, screen } from '@testing-library/react';
import AvailableMeals from './AvailableMeals';

describe('AvailableMeals component', () => {
  test('renders loading text when loading is true', () => {
    render(<AvailableMeals />);
    const loadingElement = screen.getByText('Loading Meals...');
    expect(loadingElement).toBeInTheDocument();
  });

  test('renders error message when there is an error', async () => {
    window.fetch = jest.fn().mockImplementation(() => {
      return Promise.resolve({
        ok: false,
        json: () => Promise.resolve([]),
      });
    });
    render(<AvailableMeals />);
    const errorElement = await screen.findByText('Problem Occurred In Loading Meals!');
    expect(errorElement).toBeInTheDocument();
  });

  test('renders meals when fetch is successful', async () => {
    const DUMMY_MEALS = [
      { id: 'm1', name: 'Sushi', description: 'Finest fish and veggies', price: 22.99 },
      { id: 'm2', name: 'Schnitzel', description: 'A german specialty!', price: 16.5 },
    ];
    window.fetch = jest.fn().mockImplementation(() => {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(DUMMY_MEALS),
      });
    });
    render(<AvailableMeals />);
    const mealElements = await screen.findAllByRole('listitem');
    expect(mealElements).not.toHaveLength(0);
  });
});
