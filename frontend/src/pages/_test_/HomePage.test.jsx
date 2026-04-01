import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi, describe, it, expect } from 'vitest';
import HomePage from '../HomePage';
import { axiosInstance } from '../../lib/axios';

// Mock the axios module completely to intercept API calls
vi.mock('../../lib/axios', () => ({
  axiosInstance: {
    get: vi.fn(),
  },
}));

describe('HomePage Integration Test', () => {
  it('fetches featured products and renders them', async () => {
    // 1. Mock the API response that the Product Store expects
    axiosInstance.get.mockResolvedValueOnce({
      data: {
        products: [
          {
            _id: 'test-product-1',
            name: 'Mocked Eco-Friendly T-Shirt',
            price: 29.99,
            image: 'https://example.com/mocked-tshirt.jpg',
          },
        ],
      },
    });

    // 2. Render the HomePage inside a MemoryRouter (since components might use Link)
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    // 3. Verify the static categories section renders immediately
    expect(screen.getByText('Explore Our Categories')).toBeInTheDocument();

    // 4. Wait for the mocked API call to resolve and the FeaturedProducts component to render
    await waitFor(() => {
      expect(screen.getByText('Featured')).toBeInTheDocument();
      expect(screen.getByText('Mocked Eco-Friendly T-Shirt')).toBeInTheDocument();
      expect(screen.getByText('$29.99')).toBeInTheDocument();
    });

    // Verify axios was indeed called with the correct endpoint
    expect(axiosInstance.get).toHaveBeenCalledWith('/product/featured');
  });
});
