// @vitest-environment jsdom

import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import About from './About'

afterEach(cleanup)

describe('About Page', () => {

  it('displays the About Me heading', () => {
    render(<About />)
    expect(screen.getByRole('heading', {
      name: 'About Me'
    })).toBeInTheDocument()
  })

  it('displays the profile photo', () => {
    render(<About />)
    expect(screen.getByAltText(
      'Emir Berke Peker'
    )).toBeInTheDocument()
  })

  it('displays the resume link', () => {
    render(<About />)
    expect(screen.getByRole('link', {
      name: /view my résumé/i
    })).toBeInTheDocument()
  })

})
