import React, { useState } from "react";
import { Building, Target, TrendingUp, Download, Utensils } from "lucide-react";

function StatCard({ icon: Icon, title, desc, value }) {
  return (
    <div className="flex flex-col items-center justify-center p-6 text-center transition-shadow shadow-md rounded-xl bg-neutral-900 hover:shadow-lg">
      <Icon className="w-10 h-10 mb-3 text-yellow-400" />
      <div className="mb-1 text-3xl font-extrabold text-yellow-400">{value}</div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  );
}

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState("story");

  return (
    <div className="min-h-screen text-white bg-black">
      {/* Hero Section */}
      <section className="relative px-6 py-24 text-center bg-neutral-950">
        <h1 className="mb-6 text-4xl font-extrabold text-yellow-400 md:text-6xl">
          About Us
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-gray-300">
          Discover our journey, mission, and the values that fuel our passion for delivering delicious experiences.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-6 mt-12 md:grid-cols-4">
          <StatCard icon={Building} title="Restaurants" desc="Across the country" value="50+" />
          <StatCard icon={Utensils} title="Dishes Served" desc="Happy customers daily" value="10K+" />
          <StatCard icon={Target} title="Our Mission" desc="Quality & Taste" value="100%" />
          <StatCard icon={TrendingUp} title="Growth" desc="Year over year" value="25%+" />
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="sticky top-0 z-20 bg-black shadow-md">
        <div className="flex justify-center gap-6 py-4">
          {[
            { id: "story", label: "Our Story", icon: Building },
            { id: "mission", label: "Mission & Values", icon: Target },
            { id: "timeline", label: "Our Journey", icon: TrendingUp }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                role="tab"
                aria-selected={isActive}
                className={`flex items-center gap-3 px-6 py-2 rounded-full font-medium transition-all ${
                  isActive
                    ? "bg-yellow-500 text-black shadow-lg"
                    : "text-gray-400 hover:text-yellow-400 hover:bg-neutral-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <section className="px-6 py-16 md:px-16">
        {activeTab === "story" && (
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-4 text-3xl font-bold text-yellow-400">Our Story</h2>
            <p className="leading-relaxed text-gray-300">
              Founded with a passion for authentic flavors, our journey began in a small kitchen with big dreams. Today, we bring communities together through the love of food, sharing joy in every bite.
            </p>
          </div>
        )}

        {activeTab === "mission" && (
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-4 text-3xl font-bold text-yellow-400">Mission & Values</h2>
            <p className="leading-relaxed text-gray-300">
              Our mission is to serve high-quality, flavorful meals with integrity. Guided by values of sustainability, customer satisfaction, and innovation, we continuously strive to improve and inspire.
            </p>
          </div>
        )}

        {activeTab === "timeline" && (
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-10 text-3xl font-bold text-center text-yellow-400">Our Journey</h2>
            <div className="space-y-10">
              {[
                { year: "2010", text: "Our humble beginnings with a small diner." },
                { year: "2015", text: "Expanded across multiple cities, serving thousands." },
                { year: "2020", text: "Introduced eco-friendly packaging and delivery." },
                { year: "2023", text: "Recognized as one of the top culinary brands." }
              ].map((event, i) => (
                <div
                  key={i}
                  className={`flex flex-col md:flex-row ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-6`}
                >
                  <div className="px-6 py-3 font-bold text-black bg-yellow-500 rounded-full shadow-md">
                    {event.year}
                  </div>
                  <div className="flex-1 p-6 shadow-md bg-neutral-900 rounded-xl">
                    <p className="text-gray-300">{event.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Call to Action */}
      <section className="py-16 text-center bg-neutral-900">
        <h2 className="mb-6 text-3xl font-bold text-yellow-400">Experience the Flavor</h2>
        <p className="max-w-2xl mx-auto mb-8 text-gray-400">
          Ready to indulge in meals crafted with passion and precision? Join us on our journey and taste the difference today.
        </p>
        <div className="flex justify-center gap-6">
          <a href="#" className="flex items-center gap-2 px-6 py-3 font-medium text-black transition bg-yellow-500 rounded-full shadow hover:bg-yellow-400">
            <Download className="w-4 h-4" /> Download Our App
          </a>
          <a href="#" className="flex items-center gap-2 px-6 py-3 font-medium text-yellow-400 transition rounded-full shadow bg-neutral-800 hover:bg-neutral-700">
            <Utensils className="w-4 h-4" /> View Menu
          </a>
        </div>
      </section>
    </div>
  );
}
