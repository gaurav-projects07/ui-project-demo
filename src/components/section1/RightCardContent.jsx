import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

const RightCardContent = ({ color, id, tag, description }) => {
    return (
        <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
            <h2 className="bg-white text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center">
                {id + 1}
            </h2>

            <div>
                <p className="text-xl leading-relaxed text-white mb-14">
                    {description}
                </p>

                <div className="flex justify-between">
                    <button
                        style={{ backgroundColor: color }}
                        className="text-white font-medium px-8 py-2 rounded-full"
                    >
                        {tag}
                    </button>

                    <button className="text-white font-medium px-3 py-2 rounded-full hover:bg-white/20 transition-all duration-300">
                        <FontAwesomeIcon icon={faArrowRight} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RightCardContent;