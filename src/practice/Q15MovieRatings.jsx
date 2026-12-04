// Q15. Reusable star rating   [HARD | APPLY]
// Topics: Reusable components, Props (including functions and default values),
//         State in child AND parent, Mouse events, Lists, Conditions
//
// TASK:
// PART A: StarRating (a reusable child component)
// 1. StarRating receives 2 props: maxStars (default value 5) and onRate (a function).
//    Use a default value in the parameter:  function StarRating({ maxStars = 5, onRate })
// 2. It has its OWN 2 state variables:
//      rating      : starts as 0  (the clicked rating)
//      hoverRating : starts as 0  (the star the mouse is over)
// 3. Create an array of star numbers from 1 to maxStars:
//      const stars = Array.from({ length: maxStars }, (_, i) => i + 1);
//    Use map() to show one <span> per star (key = the star number):
//      a) The star shows "★" if star <= (hoverRating || rating), otherwise "☆".
//         (So while hovering, the hover value wins. Otherwise the clicked rating shows.)
//      b) onMouseEnter : set hoverRating to this star
//      c) onMouseLeave : set hoverRating back to 0
//      d) onClick      : set rating to this star AND call onRate(star)
// 4. After the stars show a <span>:
//      rating 0  : "Not rated"
//      otherwise : "<rating> / <maxStars>"
//
// PART B: MovieRatings (the parent)
// 5. Make a state variable called ratings that starts as {} (an empty object).
//    It stores the rating of each movie by id, for example: { 1: 4, 3: 2 }
// 6. Write handleRate(movieId, value) that saves the value for that movie:
//      setRatings({ ...ratings, [movieId]: value })
// 7. Use map() on movies. For each movie show a <div> (key = movie.id) with
//    an <h4> with the title, then:
//      <StarRating onRate={(value) => handleRate(movie.id, value)} />
// 8. Below the movies show:
//      a) a <p>:   Rated movies: <count> of <total>
//         (count = Object.keys(ratings).length)
//      b) a <p>:   Average rating: <average>   with ONE decimal (use toFixed(1))
//         If no movie is rated yet show "No ratings yet" instead.
//
// THINK: each StarRating keeps its own rating. Rating one movie must NOT change the others.
//
// EXPECTED BEHAVIOUR:
//   Hover over star 3 of the first movie : ★★★☆☆, but "Not rated" stays
//   Click star 4 on Inception and star 3 on Dangal :
//     "Rated movies: 2 of 3" and "Average rating: 3.5"


import { useState } from "react";

const movies = [
  { id: 1, title: "Inception" },
  { id: 2, title: "3 Idiots" },
  { id: 3, title: "Dangal" },
];

function StarRating({ maxStars = 5, onRate }) {
  // Child component has its own state.
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  // Create star numbers from 1 to maxStars.
  const stars = Array.from(
    { length: maxStars },
    (_, i) => i + 1
  );

  return (
    <div>
      {stars.map((star) => (
        <span
          key={star}
          onMouseEnter={() => setHoverRating(star)}
          onMouseLeave={() => setHoverRating(0)}
          onClick={() => {
            setRating(star);
            onRate(star);
          }}
          style={{
            cursor: "pointer",
            fontSize: "24px",
            color: "gold",
          }}
        >
          {star <= (hoverRating || rating) ? "★" : "☆"}
        </span>
      ))}

      <span>
        {rating === 0
          ? "Not rated"
          : `${rating} / ${maxStars}`}
      </span>
    </div>
  );
}

function MovieRatings() {
  // Parent component stores ratings of all movies.
  const [ratings, setRatings] = useState({});

  function handleRate(movieId, value) {
    setRatings({
      ...ratings,
      [movieId]: value,
    });
  }

  // Calculate rated movie count and average.
  const count = Object.keys(ratings).length;

  const average =
    count === 0
      ? 0
      : Object.values(ratings).reduce(
          (total, value) => total + value,
          0
        ) / count;

  return (
    <div>
      {movies.map((movie) => (
        <div key={movie.id}>
          <h4>{movie.title}</h4>

          <StarRating
            onRate={(value) =>
              handleRate(movie.id, value)
            }
          />
        </div>
      ))}

      <p>
        Rated movies: {count} of {movies.length}
      </p>

      <p>
        Average rating:{" "}
        {count === 0 ? "No ratings yet" : average.toFixed(1)}
      </p>
    </div>
  );
}

export default MovieRatings;
