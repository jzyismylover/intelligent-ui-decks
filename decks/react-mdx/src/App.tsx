import React from 'react'
import { SlideDeck } from './deck/SlideDeck'
import { slides } from './slides.mdx'

export default function App() {
  return <SlideDeck slides={slides} deckTitle="Intelligent UI · React + MDX" />
}
