import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";

const HeroSection = () => {
  return (
    <main className="hero-section main">
    <div className="container grid grid-two-cols">
        <div className="hero-container">
            <h1 className="heading-xl">Explore the world , one country at a time</h1>
            <p className="paragraph">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis in adipisci odio eos ex consequuntur tempore dolorum ratione? Sed rerum ut dolorum obcaecati quidem recusandae!</p>
            <button className="btn btn-darken btn-inline bg-white-box">
                Start Exploring <FaLongArrowAltRight></FaLongArrowAltRight>
            </button>
        </div>
        <div className="hero-images">
            <img src="/iamges/world.png" alt="world-images"
            className="banner-image" />
        </div>
    </div>
</main>
  )
}

export default HeroSection
