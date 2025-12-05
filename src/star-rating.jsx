import { range } from "./util.js"

function StarRating({ rating }) {
  /*
    Here's the markup for a single star:

    <img
      alt=""
      className="gold-star"
      // src="https://sandpack-bundler.vercel.app/img/gold-star.svg"
      src="/star.svg"
    />

    Your job is to repeat this element
    based on the `rating` prop.
    If the rating is 4, we need 4 copies.
  */
  const stars = range(rating)

  return (
    <div className="star-wrapper">
      {stars.map((starIndex) => (
        <img
          key={starIndex}
          alt=""
          className="gold-star"
          src="/star.svg"
        />
      ))}
    </div>
  )
}

export default StarRating
