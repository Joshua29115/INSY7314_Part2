import { render, screen } from '@testing-library/react'
import Hero from './Hero'

test('renders SwiftPay headline', () => {
  render(<Hero authed={false} />)
  expect(screen.getByText(/SwiftPay/i)).toBeInTheDocument()
})
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
