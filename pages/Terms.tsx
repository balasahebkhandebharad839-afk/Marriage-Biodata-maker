import React from 'react';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-maroon-900 mb-8 font-serif border-b pb-4">Terms & Conditions</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8 space-y-6 text-gray-700 text-sm">
        <h2 className="text-lg font-bold text-gray-900">1. Acceptance of Terms</h2>
        <p>
            By accessing and using Vivaha, you accept and agree to be bound by the terms and provision of this agreement.
        </p>

        <h2 className="text-lg font-bold text-gray-900">2. Use License</h2>
        <p>
            Permission is granted to temporarily download one copy of the materials (the generated biodata PDF) for personal, non-commercial transitory viewing only.
        </p>

        <h2 className="text-lg font-bold text-gray-900">3. Disclaimer</h2>
        <p>
            The materials on Vivaha's website are provided "as is". Vivaha makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties, including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
        </p>

        <h2 className="text-lg font-bold text-gray-900">4. Limitations</h2>
        <p>
            In no event shall Vivaha be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Vivaha's website.
        </p>
      </div>
    </div>
  );
};

export default Terms;
