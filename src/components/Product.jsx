import React from "react";
import { StarIcon } from "@heroicons/react/24/outline"; // Heroicons for stars
import { Fragment } from "react"; // To avoid react key warnings

const Product = ({ title, price, image, rate, count }) => {
  const renderStars = (rating) => {
    if (typeof rating !== "number" || rating < 0 || rating > 5) {
      console.warn(`Invalid rating value : ${rating}`);
      return null;
    }

    const fullStars = Math.floor(rating); // Full stars based on the integer part
    const halfStar = rating % 1 >= 0.5 ? 1 : 0; // Half star if the fractional part is >= 0.5
    const emptyStars = 5 - fullStars - halfStar; // The remaining empty stars

    return (
      <>
        {/* Full stars */}
        {[...Array(fullStars)].map((_, index) => (
          <StarIcon key={`full-${index}`} className="h-5 w-5 text-yellow-400" />
        ))}

        {/* Half star */}
        {halfStar > 0 && (
          <Fragment>
            <StarIcon className="h-5 w-5 text-yellow-400 opacity-50" />
          </Fragment>
        )}

        {/* Empty stars */}
        {[...Array(emptyStars)].map((_, index) => (
          <StarIcon key={`empty-${index}`} className="h-5 w-5 text-gray-300" />
        ))}
      </>
    );
  };

  return (
    <div className="bg-white/90 backdrop-blur-md border border-amber-300 shadow-xl rounded-2xl p-4 flex flex-col h-auto transform hover:-translate-y-2 hover:shadow-yellow-200 transition-all duration-300 gap-2">
      <div className="w-full max-w-xs h-52 rounded-lg flex justify-center items-center overflow-hidden">
        <img src={image} alt={title} className="h-full object-contain" />
      </div>

      <h2 className="font-semibold text-lg">{title}</h2>
      <p className="text-lg text-gray-800 font-bold">${price}</p>

      {/* Render rating stars */}
      <div className="flex items-center gap-1">
        <div className="flex">{renderStars(rate)}</div>
        <span className="text-black text-sm ms-2">({count} reviews)</span>
      </div>

      <button
        className="mt-auto w-full text-sm rounded-lg bg-linear-to-r from-orange-400 via-black-500 to-yellow-300 p-3 hover:cursor-pointer"
        onClick={() => {
          console.log(title);
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default Product;
