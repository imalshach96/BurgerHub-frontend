import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Star, Users, Award, Globe } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-yellow-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-black via-gray-900 to-black text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Get in <span className="text-yellow-400">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Experience culinary excellence with Sri Lanka's most trusted food delivery platform. 
              We're here to serve you 24/7 with passion and dedication.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-400" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-yellow-400" />
                <span>50K+ Happy Customers</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-400" />
                <span>Best Food Delivery 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="relative -mt-16 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center border-2 border-yellow-100 hover:border-yellow-400 transition-all">
              <div className="text-3xl font-bold text-yellow-500 mb-1">24/7</div>
              <div className="text-gray-700">Support Available</div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center border-2 border-yellow-100 hover:border-yellow-400 transition-all">
              <div className="text-3xl font-bold text-yellow-500 mb-1">&lt;30min</div>
              <div className="text-gray-700">Average Response</div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center border-2 border-yellow-100 hover:border-yellow-400 transition-all">
              <div className="text-3xl font-bold text-yellow-500 mb-1">500+</div>
              <div className="text-gray-700">Restaurant Partners</div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center border-2 border-yellow-100 hover:border-yellow-400 transition-all">
              <div className="text-3xl font-bold text-yellow-500 mb-1">99.9%</div>
              <div className="text-gray-700">Uptime Guarantee</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-black mb-4">
                Multiple Ways to <span className="text-yellow-500">Connect</span>
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Choose the most convenient way to reach us. Our dedicated support team 
                is always ready to assist you with orders, partnerships, or any inquiries.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-100 hover:border-yellow-400 hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-100 rounded-xl p-3 flex-shrink-0">
                    <Phone className="h-6 w-6 text-black" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold text-black mb-2">Phone Support</h3>
                    <div className="space-y-1 text-gray-700">
                      <p className="font-medium">Customer Service: <span className="text-yellow-600 font-semibold">+94 11 234 5678</span></p>
                      <p className="font-medium">Restaurant Partners: <span className="text-yellow-600 font-semibold">+94 11 234 5679</span></p>
                      <p className="font-medium">Delivery Support: <span className="text-yellow-600 font-semibold">+94 71 123 4567</span></p>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">Available 24/7 for all inquiries</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-100 hover:border-yellow-400 hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-100 rounded-xl p-3 flex-shrink-0">
                    <Mail className="h-6 w-6 text-black" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold text-black mb-2">Email Support</h3>
                    <div className="space-y-1 text-gray-700">
                      <p>General Inquiries: <span className="text-yellow-600 font-semibold">hello@foodiehub.lk</span></p>
                      <p>Support: <span className="text-yellow-600 font-semibold">support@foodiehub.lk</span></p>
                      <p>Partnerships: <span className="text-yellow-600 font-semibold">partners@foodiehub.lk</span></p>
                      <p>Media & Press: <span className="text-yellow-600 font-semibold">press@foodiehub.lk</span></p>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">We respond within 2-4 hours</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-100 hover:border-yellow-400 hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-100 rounded-xl p-3 flex-shrink-0">
                    <MapPin className="h-6 w-6 text-black" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold text-black mb-2">Visit Our Office</h3>
                    <div className="text-gray-700">
                      <p className="font-medium mb-1">FoodieHub Headquarters</p>
                      <p>Level 15, World Trade Center</p>
                      <p>Echelon Square, Colombo 01</p>
                      <p>Western Province, Sri Lanka</p>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">Visitor parking available</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-100 hover:border-yellow-400 hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-100 rounded-xl p-3 flex-shrink-0">
                    <Clock className="h-6 w-6 text-black" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold text-black mb-2">Business Hours</h3>
                    <div className="space-y-2 text-gray-700">
                      <div className="flex justify-between">
                        <span>Monday - Friday</span>
                        <span className="font-medium">8:00 AM - 11:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday - Sunday</span>
                        <span className="font-medium">9:00 AM - 12:00 AM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Public Holidays</span>
                        <span className="font-medium">10:00 AM - 10:00 PM</span>
                      </div>
                    </div>
                    <div className="mt-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <p className="text-sm text-black font-medium">
                        🟡 Customer support available 24/7 via phone and chat
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-yellow-100">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-black mb-4">
                Send Us a <span className="text-yellow-500">Message</span>
              </h2>
              <p className="text-gray-700">
                Have a specific question or feedback? Fill out the form below and we'll get back to you promptly.
              </p>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">Inquiry Type</label>
                <select
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all"
                >
                  <option value="general">General Inquiry</option>
                  <option value="support">Customer Support</option>
                  <option value="partnership">Restaurant Partnership</option>
                  <option value="delivery">Delivery Issues</option>
                  <option value="feedback">Feedback & Suggestions</option>
                  <option value="media">Media & Press</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all"
                  placeholder="Brief description of your inquiry"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">Message *</label>
                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all"
                  placeholder="Please provide detailed information about your inquiry..."
                ></textarea>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitted}
                className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  isSubmitted
                    ? 'bg-black text-yellow-400 border-2 border-yellow-400'
                    : 'bg-yellow-400 hover:bg-yellow-500 text-black hover:shadow-lg transform hover:-translate-y-0.5 border-2 border-yellow-400'
                }`}
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle className="h-5 w-5" />
                    Message Sent Successfully!
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Send Message
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
              <p className="text-sm text-gray-700">
                <span className="font-medium text-black">Privacy Notice:</span> Your information is secure and will only be used to respond to your inquiry. 
                We never share personal data with third parties.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info Section */}
      <div className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Globe className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Island-wide Delivery</h3>
              <p className="text-gray-300">
                Serving all major cities across Sri Lanka with expanding coverage to rural areas.
              </p>
            </div>
            <div>
              <Users className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Community Driven</h3>
              <p className="text-gray-300">
                Built by food lovers, for food lovers. Join our growing community of satisfied customers.
              </p>
            </div>
            <div>
              <Award className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Quality Assured</h3>
              <p className="text-gray-300">
                Rigorous quality checks and partner verification ensure the best dining experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}