import { Bookmark } from "lucide-react";

function Card({ company, time, title, type, level, price, location, image }) {
  return (
    <div className="main">
      <div className="parent">

        <div className="top">
          <div className="left">
            <div className="round">
              <div className="second-round">
                <img src={image} />
              </div>
            </div>
          </div>

          <div className="right">
            <button>Save <Bookmark size={10} /></button>
          </div>
        </div>

        <div className="center">
          <h3>{company} <span>{time}</span></h3>
          <h2>{title}</h2>

          <div className="tag">
            <h4>{type}</h4>
            <h4>{level}</h4>
          </div>
        </div>

        <div className="bottom">
          <div className="bottom-right">
            <h3>{price}</h3>
            <span>{location}</span>
          </div>
          <button>Apply now</button>
        </div>

      </div>
    </div>
  );
}

export default Card;
