import NavbarComponent from "../components/navigations/NavbarComponent";

export default function AboutPage(){
    return (
       <>
       <>
  <meta charSet="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>About Us</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
    rel="stylesheet"
  />
  <style
    dangerouslySetInnerHTML={{
      __html: "\n    body {\n      font-family: 'Inter', sans-serif;\n    }\n  "
    }}
  />
  {/* About Us Section */}
  <section className="py-20 px-4 md:px-12 lg:px-24">
    <div className="max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16 px-4">
        <p className="text-base font-medium text-gray-500 mb-3">Our Story</p>
        <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
          About Us
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
          We are a passionate team dedicated to delivering exceptional digital
          solutions that drive growth and innovation for our clients.
        </p>
      </div>
      {/* Main Content */}
      <div className="bg-white rounded-none shadow-sm p-12 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h3 className="text-2xl font-semibold text-black mb-6">
              Who We Are
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p className="text-lg">
                Founded in 2015, we have been at the forefront of digital
                innovation, helping businesses transform their ideas into
                successful digital products. Our team of experts brings together
                years of experience in web development, design, and digital
                strategy.
              </p>
              <p className="text-lg">
                We believe in creating solutions that not only look beautiful
                but also deliver measurable results. Our client-focused approach
                ensures that every project is tailored to meet specific business
                objectives and user needs.
              </p>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">150+</div>
                <div className="text-gray-500">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">50+</div>
                <div className="text-gray-500">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">8+</div>
                <div className="text-gray-500">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">15+</div>
                <div className="text-gray-500">Team Members</div>
              </div>
            </div>
          </div>
          {/* Placeholder for Image */}
          <div className="bg-gray-100 h-96 flex items-center justify-center">
            <div className="text-center">
              <svg
                className="w-16 h-16 text-gray-400 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                ></path>
              </svg>
              <span className="text-gray-500 text-lg"></span>
              <img src="https://i.pinimg.com/736x/b6/22/7a/b6227a9bf7494f2baff0cf8c6202e303.jpg"></img>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</>

        <section className="relative bg-gradient-to from-purple-100 via-blue-100 to-green-100 py-16 px-8 overflow-hidden">
  {/* SVG Pattern Background */}
  <div className="absolute inset-0 w-full h-full -z-10">
    <svg
      className="w-full h-full"
      viewBox="0 0 1440 800"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="dots"
          patternUnits="userSpaceOnUse"
          width={40}
          height={40}
          patternTransform="rotate(45)"
        >
          <circle cx={10} cy={10} r={2} fill="#3B82F6" opacity="0.1" />
        </pattern>
      </defs>
      <rect width={1440} height={800} fill="url(#dots)" />
    </svg>
  </div>
  {/* Content Container */}
  <div className="max-w-7xl mx-auto relative z-20 grid md:grid-cols-2 gap-12 items-center">
    {/* Text Content */}
    <div className="p-8 bg-white bg-opacity-90 rounded-xl shadow-lg backdrop-blur-lg hover:scale-105 transform transition duration-300 ease-in-out">
      <h2 className="text-4xl font-extrabold text-gray-800 mb-4">About Us</h2>
      <p className="text-gray-600 mb-6 text-lg">
        We craft innovative digital experiences that elevate your brand and
        inspire your audience. Our passionate team leverages creativity and
        cutting-edge technology to bring your vision to life with precision and
        style.
      </p>
      <div className="space-y-6">
        {/* Card for each feature */}
        <div className="flex items-center space-x-4 p-4 bg-gradient-to from-purple-200 via-blue-200 to-green-200 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
          <div className="p-3 bg-white rounded-full shadow-lg hover:scale-110 transform transition duration-300">
            {/* Icon: Users */}
            <svg
              className="w-6 h-6 text-blue-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17 20v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2H17z" />
              <circle cx={12} cy={8} r={4} />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-700">
              Dedicated Team
            </h3>
            <p className="text-gray-500 text-sm">
              A passionate group of experts committed to delivering excellence
              in every project.
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-4 p-4 bg-gradient-tr from-purple-200 via-blue-200 to-green-200 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
          <div className="p-3 bg-white rounded-full shadow-lg hover:scale-110 transform transition duration-300">
            {/* Icon: Lightbulb */}
            <svg
              className="w-6 h-6 text-yellow-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M9 21h6v-1H9v1zm3-18a4 4 0 00-4 4c0 1.38.56 2.63 1.46 3.54A5.978 5.978 0 009 12h6a5.978 5.978 0 00-1.46-3.46A4 4 0 0015 7a4 4 0 00-4-4z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-700">
              Innovative Approach
            </h3>
            <p className="text-gray-500 text-sm">
              We embrace creativity and technology to craft unique solutions
              tailored for you.
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-4 p-4 bg-gradient-to from-purple-200 via-blue-200 to-green-200 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
          <div className="p-3 bg-white rounded-full shadow-lg hover:scale-110 transform transition duration-300">
            {/* Icon: User Group */}
            <svg
              className="w-6 h-6 text-green-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M16 14c-1.33 0-2.53.53-3.41 1.39A4.993 4.993 0 0012 20c1.33 0 2.53-.53 3.41-1.39A4.993 4.993 0 0016 14zM8 14c-1.33 0-2.53.53-3.41 1.39A4.993 4.993 0 004 20c1.33 0 2.53-.53 3.41-1.39A4.993 4.993 0 008 14zM12 4c-2.21 0-4 1.79-4 4 0 1.66 1.34 3 3 3h2c1.66 0 3-1.34 3-3 0-2.21-1.79-4-4-4z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-700">
              Customer Centric
            </h3>
            <p className="text-gray-500 text-sm">
              Your satisfaction is our priority — we listen, adapt, and deliver
              beyond expectations.
            </p>
          </div>
        </div>
      </div>
    </div>
    {/* Image with Overlay & Hover Effect */}
    <div className="relative p-4">
      <div className="absolute inset-0 bg-gradient-to from-purple-400 via-blue-400 to-green-400 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300" />
      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        alt="About Us"
        className="relative rounded-xl shadow-xl object-cover w-full h-full hover:opacity-90 transition-opacity duration-300"
      />
    </div>
  </div>
  
</section>

       </>
    )
}