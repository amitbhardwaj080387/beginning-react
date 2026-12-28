import { CDN_URL } from "../utils/constants";

const Card = (props) => {
  const { resData } = props;
  const { name, avgRating, sla, locality, cuisines, costForTwo } = resData.info;
  return (
    <div className="m-4 p-4 w-[200px] bg-[#f0f0f0] hover:bg-gray-400 rounded-lg">
      <img src={CDN_URL} alt="dish image" className="rounded-lg" />

      <h3 className="font-bold">{name}</h3>
      <h4 className="cuisines">{cuisines.join(", ")}</h4>
      <h4 className="rating">{`${avgRating} stars`} </h4>
      <h4 className="price">{costForTwo}</h4>
      <h4 className="delivery-time">{sla.deliveryTime} minutes</h4>
    </div>
  );
};

// Higher order component
// input Card component ==>> CardPromoted

export const withPromotedLabel = (Card) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-2 rounded-lg">
          Promoted
        </label>
        <Card {...props} />
      </div>
    );
  };
};
export default Card;
