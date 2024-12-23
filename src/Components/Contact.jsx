import React from "react";

const Contact = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto py-12 px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600">
            We'd love to hear from you! Reach out with any questions, feedback,
            or inquiries.
          </p>
        </div>

        {/* Contact Form and Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white shadow-md rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Send a Message</h2>
            <form>
              {/* Name Field */}
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2" htmlFor="name">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your name"
                />
              </div>

              {/* Email Field */}
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
              </div>

              {/* Message Field */}
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="5"
                  placeholder="Write your message"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-white shadow-md rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Get in Touch</h2>
            <p className="text-gray-600 mb-4">
              Have questions? Our team is here to help! Feel free to reach out
              using the contact details below.
            </p>
            <ul className="text-gray-800">
              <li className="mb-4">
                <span className="font-medium">Email:</span> support@eshop.com
              </li>
              <li className="mb-4">
                <span className="font-medium">Phone:</span> +1 234 567 890
              </li>
              <li className="mb-4">
                <span className="font-medium">Address:</span> 123 E-Shop Lane,
                Commerce City, USA
              </li>
            </ul>

            {/* Social Media */}
            <h3 className="text-xl font-bold text-gray-800 mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-blue-500 text-2xl hover:text-blue-600 transition"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook">Facebook</i>
              </a>
              <a
                href="#"
                className="text-blue-400 text-2xl hover:text-blue-500 transition"
                aria-label="Twitter"
              >
                <i className="fab fa-twitter">Twitter</i>
              </a>
              <a
                href="#"
                className="text-pink-500 text-2xl hover:text-pink-600 transition"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram">Instagram</i>
              </a>
              <a
                href="#"
                className="text-gray-800 text-2xl hover:text-gray-900 transition"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
