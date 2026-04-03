import one from "../assests/images/one.jpg"
import two from "../assests/images/two.jpg"
import three from "../assests/images/three.jpg"

function Product(){
  return(
    <div className="products">
        <div className="box">
            <img src={one} alt="one"></img>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe voluptatibus, voluptatem qui sed id tenetur nostrum nam nihil nemo! Necessitatibus.</p>
        </div>

        <div className="box">
            <img src={two} alt="two"></img>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe voluptatibus, voluptatem qui sed id tenetur nostrum nam nihil nemo! Necessitatibus.</p>
        </div>

        <div className="box">
            <img src={three} alt="three"></img>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe voluptatibus, voluptatem qui sed id tenetur nostrum nam nihil nemo! Necessitatibus.</p>
        </div>
    </div>

  )
}

export default Product