import React from "react";
import { Link } from "react-router-dom";
import { BsArrowRight } from "react-icons/bs";
import { FaStar, FaMapMarkerAlt, FaUserMd } from "react-icons/fa";
import starIcon from "../../assets/images/Star.png";

const DoctorCard = ({ doctor }) => {
  const { _id, name, avgRating, totalRating, photo, specialization, experiences } = doctor;

  const hospital = experiences?.[0]?.hospital || null;

  // Initials fallback when no photo
  const initials = name
    ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "DR";

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 hover:border-primaryColor transition-all duration-300 overflow-hidden flex flex-col">
      {/* Photo */}
      <div className="relative h-52 bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden flex items-center justify-center">
        {photo ? (
          <img
            src={photo}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-primaryColor flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            {initials}
          </div>
        )}

        {/* Specialization badge overlay */}
        {specialization && (
          <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-irisBlueColor text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
            {specialization}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        {/* Name */}
        <h2 className="text-[18px] font-bold text-headingColor leading-tight mb-1 group-hover:text-primaryColor transition-colors">
          {name}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <img src={starIcon} alt="star" className="w-4 h-4" />
          <span className="text-sm font-semibold text-headingColor">
            {avgRating ? Number(avgRating).toFixed(1) : "0.0"}
          </span>
          <span className="text-sm text-textColor">({totalRating || 0} reviews)</span>
        </div>

        {/* Hospital */}
        <div className="flex items-center gap-2 text-textColor text-sm mb-4 min-h-[20px]">
          {hospital ? (
            <>
              <FaMapMarkerAlt className="text-primaryColor flex-shrink-0" size={13} />
              <span className="truncate">{hospital}</span>
            </>
          ) : (
            <>
              <FaUserMd className="text-gray-300 flex-shrink-0" size={13} />
              <span className="text-gray-300">Hospital not listed</span>
            </>
          )}
        </div>

        {/* CTA */}
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xs text-textColor font-medium">View Profile</span>
          <Link
            to={`/doctors/${_id}`}
            className="w-10 h-10 rounded-full border-2 border-[#181A1E] flex items-center justify-center group-hover:bg-primaryColor group-hover:border-primaryColor transition-all duration-200"
          >
            <BsArrowRight className="text-[#181A1E] group-hover:text-white w-5 h-4 transition-colors" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
