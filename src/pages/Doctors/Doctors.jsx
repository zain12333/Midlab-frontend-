import React, { useEffect, useState } from "react";
import DoctorCard from "./../../components/Doctors/DoctorCard";
import Testimonial from "./../../components/Testimonial/Testimonial";
import { BASE_URL } from "../../config";
import useFetchData from "../../hooks/useFetchData";
import Loader from "../../components/Loader/Loading";
import Error from "../../components/Error/Error";
import { FiSearch } from "react-icons/fi";

const Doctors = () => {
  const [query, setQuery] = useState("");
  const [debounceQuery, setDebounceQuery] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => setDebounceQuery(query), 700);
    return () => clearTimeout(timeout);
  }, [query]);

  const { data: doctors, loading, error } = useFetchData(
    `${BASE_URL}/doctors?query=${debounceQuery}`
  );

  return (
    <>
      {/* ── Hero search banner ── */}
      <section className="bg-gradient-to-br from-[#eef2ff] to-[#fff9ea] py-14">
        <div className="container text-center">
          <h2 className="text-[32px] md:text-[42px] font-bold text-headingColor leading-tight">
            Find a <span className="text-primaryColor">Doctor</span>
          </h2>
          <p className="text-textColor mt-3 text-[16px] max-w-lg mx-auto">
            Search by name or specialization to find the right specialist for you.
          </p>

          {/* Search box */}
          <div className="max-w-[540px] mt-8 mx-auto bg-white rounded-full shadow-md flex items-center px-4 py-2 border border-gray-100">
            <FiSearch className="text-gray-400 flex-shrink-0 mr-3" size={20} />
            <input
              type="search"
              className="flex-1 bg-transparent focus:outline-none text-[15px] text-textColor placeholder:text-gray-400"
              placeholder="Search by name or specialization…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="text-gray-400 hover:text-gray-600 ml-2 text-lg leading-none"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Doctor grid ── */}
      <section className="py-14">
        <div className="container">
          {loading && <Loader />}
          {error && <Error />}

          {!loading && !error && doctors.length === 0 && (
            <div className="text-center py-20">
              <p className="text-textColor text-lg">
                {debounceQuery
                  ? `No doctors found for "${debounceQuery}". Try a different search.`
                  : "No approved doctors available yet."}
              </p>
            </div>
          )}

          {!loading && !error && doctors.length > 0 && (
            <>
              <p className="text-sm text-textColor mb-6">
                Showing <span className="font-semibold text-headingColor">{doctors.length}</span> doctor{doctors.length !== 1 ? "s" : ""}
                {debounceQuery && (
                  <> for "<span className="font-semibold text-primaryColor">{debounceQuery}</span>"</>
                )}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {doctors.map((doctor) => (
                  <DoctorCard key={doctor._id} doctor={doctor} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="bg-[#fafafa] py-14">
        <div className="container">
          <div className="xl:w-[470px] mx-auto text-center mb-10">
            <h2 className="heading">What our patients say</h2>
            <p className="text__para">
              World-class care for everyone. Our health system offers
              unmatched, expert health care.
            </p>
          </div>
          <Testimonial />
        </div>
      </section>
    </>
  );
};

export default Doctors;
