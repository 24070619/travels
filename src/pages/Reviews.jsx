import React, { useEffect, useState } from "react";
import { Star, MapPin, X } from "lucide-react";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    destination: "",
    rating: 5,
    comment: "",
  });

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("travelReviews")) || seedReviews;
    localStorage.setItem("travelReviews", JSON.stringify(stored));
    setReviews(stored);
  }, []);

  const filteredReviews =
    filter === "all"
      ? reviews
      : reviews.filter((r) => r.rating === Number(filter));

  const avgRating =
    reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

  const submitReview = (e) => {
    e.preventDefault();

    const updated = [form, ...reviews];
    setReviews(updated);
    localStorage.setItem("travelReviews", JSON.stringify(updated));

    setForm({
      name: "",
      destination: "",
      rating: 5,
      comment: "",
    });
    setOpen(false);
  };

  return (
    <section className="min-h-screen bg-[#fff4de] px-6 py-16 relative">
      {/* HEADER */}
      <div className="text-center mb-14">
        <h1 className="text-7xl font-extrabold">Traveler Reviews</h1>
        <p className="mt-4 text-lg opacity-70 max-w-2xl mx-auto">
          Real experiences from travelers who explored the world with us
        </p>

        <button
          onClick={() => setOpen(true)}
          className="mt-6 bg-black text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          Write a Review
        </button>
      </div>

      {/* SUMMARY */}
      <div className="max-w-5xl mx-auto bg-white rounded-3xl p-8 shadow mb-14">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-4xl font-bold">
              {avgRating.toFixed(1)} / 5
            </h2>
            <div className="flex gap-1 mt-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={`${
                    i < Math.round(avgRating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <p className="mt-2 opacity-70">
              Based on {reviews.length} reviews
            </p>
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border rounded-full px-6 py-3 font-semibold"
          >
            <option value="all">All Ratings</option>
            <option value="5">⭐⭐⭐⭐⭐</option>
            <option value="4">⭐⭐⭐⭐</option>
            <option value="3">⭐⭐⭐</option>
          </select>
        </div>
      </div>

      {/* REVIEWS GRID */}
      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredReviews.map((review, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl p-6 shadow hover:scale-[1.02] transition"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg">{review.name}</h3>
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
            </div>

            <p className="mt-4 text-gray-700 leading-relaxed">
              “{review.comment}”
            </p>

            <div className="flex items-center gap-2 mt-4 text-sm opacity-70">
              <MapPin size={14} />
              {review.destination}
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-3xl p-8 w-full max-w-lg relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4"
            >
              <X />
            </button>

            <h2 className="text-3xl font-bold mb-6">Post a Review</h2>

            <form onSubmit={submitReview} className="space-y-4">
              <input
                required
                placeholder="Your Name"
                className="w-full p-3 rounded-xl border"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <input
                required
                placeholder="Destination"
                className="w-full p-3 rounded-xl border"
                value={form.destination}
                onChange={(e) =>
                  setForm({ ...form, destination: e.target.value })
                }
              />

              <select
                value={form.rating}
                onChange={(e) =>
                  setForm({ ...form, rating: Number(e.target.value) })
                }
                className="w-full p-3 rounded-xl border"
              >
                <option value={5}>⭐⭐⭐⭐⭐</option>
                <option value={4}>⭐⭐⭐⭐</option>
                <option value={3}>⭐⭐⭐</option>
                <option value={2}>⭐⭐</option>
                <option value={1}>⭐</option>
              </select>

              <textarea
                required
                placeholder="Write your experience..."
                className="w-full p-3 rounded-xl border h-28"
                value={form.comment}
                onChange={(e) =>
                  setForm({ ...form, comment: e.target.value })
                }
              />

              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded-full font-semibold hover:scale-105 transition"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Reviews;

/* ================= MOCK REVIEWS ================= */

const seedReviews = [
  {
    name: "Aarav Mehta",
    rating: 5,
    destination: "Goa, India",
    comment:
      "The trip was perfectly planned. Hotels, transfers, and activities were seamless. Would definitely book again!",
  },
  {
    name: "Sophia Williams",
    rating: 4,
    destination: "Paris, France",
    comment:
      "Beautiful itinerary and great support team. Loved the cultural experiences and food tours.",
  },
  {
    name: "Rahul Verma",
    rating: 5,
    destination: "Bali, Indonesia",
    comment:
      "An unforgettable honeymoon. Everything was taken care of and the resorts were stunning.",
  },
];
