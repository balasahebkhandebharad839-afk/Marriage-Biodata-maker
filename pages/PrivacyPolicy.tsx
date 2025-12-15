import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-maroon-900 mb-8 font-serif border-b pb-4">Privacy Policy</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8 space-y-6 text-gray-700 text-sm">
        <p><strong>Last Updated: {new Date().toLocaleDateString()}</strong></p>

        <p>
          At Vivaha ("we", "us", "our"), we take your privacy very seriously. This Privacy Policy explains how we handle your information when you use our website.
        </p>

        <h2 className="text-lg font-bold text-gray-900">1. Data Collection and Storage</h2>
        <p>
          <strong>We do not collect or store your personal data on our servers.</strong> The data you enter into the biodata form (including names, dates of birth, contact details, and photos) is processed entirely within your web browser using local JavaScript. Once you close the tab or refresh the page, your data is lost unless you have saved the generated PDF.
        </p>

        <h2 className="text-lg font-bold text-gray-900">2. Cookies</h2>
        <p>
            We do not use tracking cookies to store your personal information. We may use third-party services (like Google Analytics or AdSense) which may place cookies on your browser for analytical or advertising purposes.
        </p>

        <h2 className="text-lg font-bold text-gray-900">3. Third-Party Services</h2>
        <p>
           This website may display advertisements provided by Google AdSense. Google uses cookies to serve ads based on your prior visits to our website or other websites. You can opt out of personalized advertising by visiting Google's Ads Settings.
        </p>

        <h2 className="text-lg font-bold text-gray-900">4. Changes to This Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. We advise you to review this page periodically for any changes.
        </p>

        <p className="mt-8 pt-4 border-t">
            If you have any questions about this Privacy Policy, please contact us.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
