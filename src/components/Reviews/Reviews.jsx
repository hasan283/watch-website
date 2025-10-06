import { useEffect, useState } from "react";
import "./Reviews.css";
import ReviewItems from "./ReviewItems";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  useEffect(() => {
    fetch("reviews.json")
      .then((res) => res.json())
      .then((data) => setReviews(data));
  }, []);
  return (
    <div className="reviews-section">
      <div className="myContainer">
        <div className="shape">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="234.282"
            height="33.332"
            viewBox="0 0 234.282 33.332"
          >
            <g
              id="Сгруппировать_9018"
              data-name="Сгруппировать 9018"
              transform="translate(-506.696 -367.867)"
            >
              <g id="Сгруппировать_9017" data-name="Сгруппировать 9017">
                <path
                  id="Контур_6827"
                  data-name="Контур 6827"
                  d="M623.73,394.985a53.144,53.144,0,0,0-7.2-3.808c-5.352-2.347-10.876-3.061-10.653-3.243a6.605,6.605,0,0,1,5.313-1.307,16.642,16.642,0,0,1,4.643,1.9c2.507,1.49,5.949,3.485,7.986,5.571"
                  fill="none"
                  stroke="#fb549b"
                  stroke-miterlimit="10"
                  stroke-width="1.238"
                ></path>
                <path
                  id="Контур_6828"
                  data-name="Контур 6828"
                  d="M622.923,394.2a6.542,6.542,0,0,0-2.208-4.278c-3.622-3.766-12.779-10.873-12.724-11.052.07-.23,2.321-.464,3.993.464,5.648,3.138,9.948,8.981,12.216,15.03"
                  fill="none"
                  stroke="#fb549b"
                  stroke-miterlimit="10"
                  stroke-width="1.238"
                ></path>
                <path
                  id="Контур_6829"
                  data-name="Контур 6829"
                  d="M623.932,395.02c-1.316-7.3-9.766-17.725-8.234-21.81.923-.159,2.182,1.532,2.8,2.506,3.428,5.408,4.917,11.891,5.529,18.265"
                  fill="none"
                  stroke="#fb549b"
                  stroke-miterlimit="10"
                  stroke-width="1.238"
                ></path>
                <path
                  id="Контур_6830"
                  data-name="Контур 6830"
                  d="M624.312,395.124a53.141,53.141,0,0,1,7.2-3.807c5.352-2.348,10.877-3.062,10.653-3.244a6.6,6.6,0,0,0-5.313-1.306,16.609,16.609,0,0,0-4.643,1.9c-2.507,1.491-5.949,3.485-7.986,5.572"
                  fill="none"
                  stroke="#fb549b"
                  stroke-miterlimit="10"
                  stroke-width="1.238"
                ></path>
                <path
                  id="Контур_6831"
                  data-name="Контур 6831"
                  d="M625.119,394.343a6.537,6.537,0,0,1,2.208-4.277c3.622-3.767,12.779-10.874,12.724-11.053-.07-.229-2.321-.464-3.993.464-5.647,3.138-9.948,8.981-12.216,15.03"
                  fill="none"
                  stroke="#fb549b"
                  stroke-miterlimit="10"
                  stroke-width="1.238"
                ></path>
                <path
                  id="Контур_6832"
                  data-name="Контур 6832"
                  d="M624.11,395.159c1.317-7.3,9.766-17.724,8.234-21.81-.923-.159-2.182,1.532-2.8,2.506-3.429,5.408-4.917,11.892-5.529,18.266"
                  fill="none"
                  stroke="#fb549b"
                  stroke-miterlimit="10"
                  stroke-width="1.238"
                ></path>
                <path
                  id="Контур_6833"
                  data-name="Контур 6833"
                  d="M623.9,393.809c.512-7.645,3.362-21.017.715-24.917a10.268,10.268,0,0,0-1.9,5.618c-.466,5.947.515,11.912,1.145,17.845"
                  fill="none"
                  stroke="#fb549b"
                  stroke-miterlimit="10"
                  stroke-width="1.238"
                ></path>
              </g>
              <path
                id="Контур_6834"
                data-name="Контур 6834"
                d="M630.044,396.935H739.616"
                fill="none"
                stroke="#fb549b"
                stroke-miterlimit="10"
                stroke-width="1.098"
              ></path>
              <path
                id="Контур_6835"
                data-name="Контур 6835"
                d="M509.33,396.935H618.9"
                fill="none"
                stroke="#fb549b"
                stroke-miterlimit="10"
                stroke-width="1.098"
              ></path>
              <path
                id="Контур_6836"
                data-name="Контур 6836"
                d="M513.4,392.652a14.659,14.659,0,0,1-4.96,4.218,8.031,8.031,0,0,1,5.288,3.262"
                fill="none"
                stroke="#fb549b"
                stroke-miterlimit="10"
                stroke-width="1.098"
              ></path>
              <path
                id="Контур_6837"
                data-name="Контур 6837"
                d="M517.848,393.764a5.386,5.386,0,0,1-3.495,2.955,7.307,7.307,0,0,1,4.7,3.337"
                fill="none"
                stroke="#fb549b"
                stroke-miterlimit="10"
                stroke-width="1.098"
              ></path>
              <path
                id="Контур_6838"
                data-name="Контур 6838"
                d="M734.588,392.8a12.871,12.871,0,0,0,5.375,4.415l-4.106,3.571"
                fill="none"
                stroke="#fb549b"
                stroke-miterlimit="10"
                stroke-width="1.098"
              ></path>
              <path
                id="Контур_6839"
                data-name="Контур 6839"
                d="M731.324,393.879a16.079,16.079,0,0,0,2.712,2.65l-2.316,3.122"
                fill="none"
                stroke="#fb549b"
                stroke-miterlimit="10"
                stroke-width="1.098"
              ></path>
            </g>
          </svg>
        </div>
        <div className="section-title">Our Clients Say</div>
        <div className="reviews-container">
          {reviews.map((review) => (
            <ReviewItems key={review.id} review={review}></ReviewItems>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
