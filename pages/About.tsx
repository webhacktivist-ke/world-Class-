import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center gap-16 mb-24">
          <div className="w-full md:w-1/2">
             <img src="https://picsum.photos/id/433/800/1000" alt="Founder" className="w-full rounded-lg shadow-xl" />
          </div>
          <div className="w-full md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6">Our Legacy</h1>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Founded in 2010, World Class was born from a simple yet powerful idea: luxury is personal. 
              We believe that travel is not about the destination, but about the way it makes you feel.
            </p>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Our team of expert curators scours the globe to find the hidden gems, the private estates, 
              and the authentic experiences that are inaccessible to the average tourist.
            </p>
            <div className="border-l-4 border-amber-400 pl-6 my-8">
              <p className="font-serif text-2xl text-slate-800 italic">
                "We don't sell travel; we design memories that last a lifetime."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
