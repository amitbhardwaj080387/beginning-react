import { CDN_URL } from "../utils/constants";

const Card = (props) => {
  const { resData } = props;
  const { name, avgRating, sla, locality, cuisines, costForTwo } = resData.info;
  return (
    <div className="card-elem">
      <div className="img">
        <img src={CDN_URL} alt="dish image" />
      </div>
      <div className="dish-name">
        <h3 className="dis-name">{name}</h3>
        <h4 className="cuisines">{cuisines.join(", ")}</h4>
        <h4 className="rating">{`${avgRating} stars`} </h4>
        <h4 className="price">{costForTwo}</h4>
        <h4 className="delivery-time">{sla.deliveryTime} minutes</h4>
      </div>
    </div>
  );
};

export default Card;
