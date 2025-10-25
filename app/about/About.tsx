"use client"


import BrandStory from './BrandStory'
import OwnerMsg from './OwnerMsg'
import Values from './Values'
import Mission from './Mission'


export default function About() {


  return (
    <div className="min-h-screen bg-white">
      <Mission />
      <BrandStory />
      <OwnerMsg />
      <Values />
    </div>
  )
}