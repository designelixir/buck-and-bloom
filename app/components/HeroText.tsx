import Link from "next/link";
import ScrollArrow from "./ScrollArrow";

export default function HeroText() {

  return (
    <div className="hero-wrapper hero-wrapper-bg fade-in flex-start-center flex-column full-width" >
      <div className="hero-wrapper-text flex-center-center flex-column">
        <h1 className="centered-text">Artisan cheese hand-crafted in Colorado&apos;s Highlands</h1>
        <h3 className="centered-text">
          Buck and Bloom Cheese Company is a small but mighty team of cheesemakers offering artisan goat and cow cheeses to our home state of Colorado. 
          At our creamery in Buena Vista, we create a variety of cheeses: several flavorful fresh chevres, fromage blanc, goat milk feta, bloomy rind cheeses, pepperjack, and aged goat and cow cheeses that ripen in our underground cheese cave. 
        </h3>

            
                
        <Link href="https://www.instagram.com/buckandbloomcheese/" target="_blank" className="no-link-styling" style={{marginTop:'15px'}}>
            <button> @buckandbloomcheese</button>
        </Link>
      </div>
      <ScrollArrow></ScrollArrow>
        
            
    </div>
  );
}
