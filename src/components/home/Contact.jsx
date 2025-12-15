import React from 'react';

const Contact = () => (
  <section className="max-w-3xl mx-auto p-8 rounded-2xl shadow-lg mt-12 mb-12">
    <h1 className="text-4xl font-bold text-white mb-6 text-center">Contact Me</h1>
    
    {/* Contact details only */}
    <div className="flex flex-col items-center space-y-4">
      <p className="text-lg">
        <span className="font-semibold text-white">Email:</span>{' '}
        <a href="mailto:vikram.adhikari001@gmail.com" className="text-white hover:underline">
          vikram.adhikari001@gmail.com
        </a>
      </p>
      {/* <p className="text-lg">
        <span className="font-semibold text-white">Phone:</span>{' '}
        <a href="tel:+91XXXXXXXXXX" className="text-white hover:underline">
          +91-8171080138
        </a>
      </p> */}
      <div className="flex space-x-6 mt-2">
        <a
          href="https://www.linkedin.com/in/vikram-adhikari-253b36227/"
          className="text-gray-100 hover:underline font-semibold"
          target="_blank" rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/vikram-adhikari"
          className="text-gray-100 hover:underline font-semibold"
          target="_blank" rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
