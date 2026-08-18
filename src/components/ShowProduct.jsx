import React from 'react';
import { Link } from 'react-router-dom';

const ShowProduct = ({ data }) => {
  return (
    <div className="group bg-white dark:bg-gray-800 w-[280px] lg:w-[300px] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

      {/* Product Image */}
      <Link to={`/productdetails/${data.id}`}>
        <div className="relative h-[280px] bg-gray-50 dark:bg-gray-700 flex items-center justify-center overflow-hidden">

          <img
            src={data.image}
            alt={data.title}
            className="h-full w-full object-contain p-8 group-hover:scale-110 transition-transform duration-500"
          />

          {/* Rating Badge */}
          <div className="absolute top-4 left-4 bg-white dark:bg-gray-900 px-3 py-1 rounded-full shadow-md text-sm font-semibold">
            ⭐ {data.rating.rate}
          </div>

        </div>
      </Link>

      {/* Product Information */}
      <div className="p-5">

        <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
          {data.category}
        </p>

        <Link to={`/productdetails/${data.id}`}>
          <h2 className="font-semibold text-lg text-gray-900 dark:text-white line-clamp-2 min-h-[56px] hover:text-gray-600 dark:hover:text-gray-300 transition">
            {data.title}
          </h2>
        </Link>

        <div className="flex items-center justify-between mt-5">

          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              ${data.price}
            </p>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {data.rating.count} ratings
            </p>
          </div>

          <Link
            to={`/productdetails/${data.id}`}
            className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-700 transition"
          >
            View
          </Link>

        </div>

      </div>
    </div>
  );
};

export default ShowProduct;