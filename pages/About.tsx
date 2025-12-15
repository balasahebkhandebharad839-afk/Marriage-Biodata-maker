import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-maroon-900 mb-8 font-serif border-b pb-4">About Vivaha</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8 space-y-6 text-gray-700 leading-relaxed">
        <p>
          Welcome to <strong>Vivaha</strong>, the easiest and most secure way to create professional Indian marriage biodata online.
        </p>

        <p>
          In the Indian culture, a marriage biodata is often the first step in the journey of finding a life partner. It is more than just a resume; it's a reflection of your personality, family values, and background. However, creating a well-formatted biodata can be time-consuming and difficult if you don't have design skills.
        </p>

        <p>
          We built this tool to solve that problem. Our mission is to provide a free, easy-to-use platform where anyone can create a beautiful biodata in minutes, without any technical knowledge.
        </p>

        <h2 className="text-xl font-bold text-maroon-800 mt-6">Why Use Vivaha?</h2>
        <ul className="list-disc pl-5 space-y-2">
            <li><strong>Completely Free:</strong> No hidden charges or premium subscriptions.</li>
            <li><strong>Privacy First:</strong> We use a client-side architecture. This means your personal data never leaves your browser. We don't store it on any server.</li>
            <li><strong>Traditional Design:</strong> Our templates are crafted to appeal to traditional sensibilities while looking modern and clean.</li>
            <li><strong>Instant PDF:</strong> Generate and download your biodata instantly.</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
