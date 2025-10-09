import { render, screen } from '@testing-library/react'
import Hero from './Hero'

test('renders SwiftPay headline', () => {
  render(<Hero authed={false} />)
  expect(screen.getByText(/SwiftPay/i)).toBeInTheDocument()
})
