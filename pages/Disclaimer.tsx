import React from 'react';

const Disclaimer: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-maroon-900 mb-8 font-serif border-b pb-4">Disclaimer</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8 space-y-6 text-gray-700">
        <p>
            The information provided on Vivaha is for general informational purposes only. All information on the site is provided in good faith, however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.
        </p>
        
        <p>
            The generated biodata is based solely on the user's input. We are not responsible for any misuse of the generated documents or the information contained therein. Users are solely responsible for the content they enter into the form.
        </p>

        <p>
            We are not a matchmaking service and do not verify any details entered by users.
        </p>
      </div>
    </div>
  );
};

export default Disclaimer;
