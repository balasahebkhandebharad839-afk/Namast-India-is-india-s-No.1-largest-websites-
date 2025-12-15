import React from 'react';

interface LegalProps {
  type: 'privacy' | 'terms' | 'disclaimer';
}

export const Legal: React.FC<LegalProps> = ({ type }) => {
  const renderContent = () => {
    switch (type) {
      case 'privacy':
        return (
          <>
            <h1 className="text-4xl font-serif font-bold text-stone-900 mb-8">Privacy Policy</h1>
            <p className="mb-4 text-stone-700">Last updated: {new Date().toLocaleDateString()}</p>
            <div className="prose prose-stone max-w-none">
              <p>At Namaste India, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Namaste India and how we use it.</p>
              <h3 className="text-xl font-bold mt-6 mb-2">Log Files</h3>
              <p>Namaste India follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics.</p>
              <h3 className="text-xl font-bold mt-6 mb-2">Consent</h3>
              <p>By using our website, you hereby consent to our Privacy Policy and agree to its terms.</p>
            </div>
          </>
        );
      case 'disclaimer':
        return (
          <>
            <h1 className="text-4xl font-serif font-bold text-stone-900 mb-8">Disclaimer</h1>
            <div className="prose prose-stone max-w-none">
              <p>The information provided by Namaste India ("we," "us," or "our") on our website is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.</p>
              <h3 className="text-xl font-bold mt-6 mb-2">External Links Disclaimer</h3>
              <p>The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.</p>
            </div>
          </>
        );
      case 'terms':
        return (
          <>
            <h1 className="text-4xl font-serif font-bold text-stone-900 mb-8">Terms and Conditions</h1>
            <div className="prose prose-stone max-w-none">
              <p>Welcome to Namaste India!</p>
              <p>These terms and conditions outline the rules and regulations for the use of Namaste India's Website.</p>
              <p>By accessing this website we assume you accept these terms and conditions. Do not continue to use Namaste India if you do not agree to take all of the terms and conditions stated on this page.</p>
              <h3 className="text-xl font-bold mt-6 mb-2">License</h3>
              <p>Unless otherwise stated, Namaste India and/or its licensors own the intellectual property rights for all material on Namaste India. All intellectual property rights are reserved.</p>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="pt-24 pb-16 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-stone-100">
            {renderContent()}
        </div>
      </div>
    </div>
  );
};