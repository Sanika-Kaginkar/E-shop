import React from "react";

const About = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto py-12 px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
          <p className="text-lg text-gray-600">
            At <span className="font-semibold text-blue-500">E-Shop</span>, we
            are committed to providing the best online shopping experience.
          </p>
        </div>

        {/* Mission Statement */}
        <section className="bg-white shadow-md rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            Our Mission
          </h2>
          <p className="text-gray-600 text-center">
            To bring top-quality products to your doorstep with the best
            customer service and unbeatable prices. We strive to empower
            customers by offering a seamless and secure shopping experience.
          </p>
        </section>

        {/* Highlights Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Highlight 1 */}
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <div className="text-blue-500 text-4xl mb-4">
                <i className="fas fa-truck"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
              <p className="text-gray-600">
                Get your products delivered quickly and reliably to your
                doorstep.
              </p>
            </div>

            {/* Highlight 2 */}
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <div className="text-blue-500 text-4xl mb-4">
                <i className="fas fa-lock"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
              <p className="text-gray-600">
                Enjoy safe and secure payment options to shop with confidence.
              </p>
            </div>

            {/* Highlight 3 */}
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <div className="text-blue-500 text-4xl mb-4">
                <i className="fas fa-star"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Top Quality</h3>
              <p className="text-gray-600">
                We offer a curated selection of the highest-quality products.
              </p>
            </div>

            {/* Highlight 4 */}
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <div className="text-blue-500 text-4xl mb-4">
                <i className="fas fa-headset"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-600">
                Our customer support team is here to assist you anytime.
              </p>
            </div>

            {/* Highlight 5 */}
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <div className="text-blue-500 text-4xl mb-4">
                <i className="fas fa-thumbs-up"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Customer Satisfaction</h3>
              <p className="text-gray-600">
                We prioritize your satisfaction with every purchase.
              </p>
            </div>

            {/* Highlight 6 */}
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <div className="text-blue-500 text-4xl mb-4">
                <i className="fas fa-globe"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Global Reach</h3>
              <p className="text-gray-600">
                Delivering happiness to customers worldwide.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
