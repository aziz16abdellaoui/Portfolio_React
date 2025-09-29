import React from 'react';
import { services, summary, skills, education, achievements } from '../constants';
import Footer from './Footer';
import ServiceCard from './ServiceCard';
import ButtonLink from './ButtonLink';

const About = () => {
  return (
    <div>
      <div className='bg-black h-full w-full text-white sm:flex sm:justify-around about py-12 mt-8 overflow-x-hidden' id='about'>
        <div className='flex flex-col justify-around'>
          <div className='sm:px-16 px-2'>
            <h2 className='text-4xl sm:text-5xl font-extrabold mt-2'>Introduction</h2>
            <p className='mt-3 mb-6 text-[17px] max-w-3xl leading-[30px]'>
              👨‍💻 Hi, I'm {summary.title} based in {summary.location}. {summary.description}
              <br /><br />
              I specialize in creating modern web applications with clean, maintainable code and exceptional user experiences. My passion lies in solving complex problems and building systems that scale.
              <a className='text-green-300 hover:text-green-500 duration-300' href={summary.linkedin} target='_blank' rel='noopener noreferrer'> Connect on LinkedIn</a>
            </p>
            
            {/* Skills Section */}
            <div className='mb-8'>
              <h3 className='text-2xl font-bold mb-4 text-yellow-200'>Technical Skills</h3>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div>
                  <h4 className='text-lg font-semibold mb-2'>Frontend</h4>
                  <p className='text-gray-300'>{skills.frontend.join(', ')}</p>
                </div>
                <div>
                  <h4 className='text-lg font-semibold mb-2'>Backend</h4>
                  <p className='text-gray-300'>{skills.backend.join(', ')}</p>
                </div>
                <div>
                  <h4 className='text-lg font-semibold mb-2'>Programming</h4>
                  <p className='text-gray-300'>{skills.programming.join(', ')}</p>
                </div>
                <div>
                  <h4 className='text-lg font-semibold mb-2'>Databases</h4>
                  <p className='text-gray-300'>{skills.databases.join(', ')}</p>
                </div>
              </div>
            </div>

            <div className='flex gap-4'>
              <ButtonLink
                url='https://drive.google.com/drive/folders/1Zuf9KL8W81RaGTqZ0VD_rljxtZYh9VlZ?usp=sharing'
                text='View Resume →'
                padding='p-3'
              />
              <ButtonLink
                url={summary.github}
                text='GitHub Profile →'
                padding='p-3'
              />
            </div>
          </div>
          <div className='mt-20 flex justify-center flex-wrap gap-7'>
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default About;
