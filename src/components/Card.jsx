import React from 'react';

const Card = ({ title, description, imageUrl, actions }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <h3 className="text-lg font-medium text-text mb-2">{title}</h3>
        <p className="text-text text-sm mb-4">{description}</p>
        {actions && (
          <div className="flex space-x-2">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
