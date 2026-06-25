import React from 'react';
import RightCard from './RightCard';

const RightContent = ({ users = [] }) => {
  console.log(users);

  return (
    <div
    id='right'
    className='h-full flex rounded-4xl overflow-x-auto flex-nowrap gap-10 p-6 w-full lg:w-2/3 scroll-smooth'
    >
      {users.map((elem, idx) => (
        <RightCard
          key={idx}
          color={elem.color}
          id={idx}
          img={elem.img}
          tag={elem.tag}
          description={elem.description}
        />
      ))}
    </div>
  );
};

export default RightContent;