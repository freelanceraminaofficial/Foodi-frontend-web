import React from "react";

const SectionTitle = ({
  subHeading,
  heading,
  highlight,
  description,
  align = "text-left items-start", // default fallback
  headingWidth,
  descriptionWidth,
}) => {
  return (
    <div className={`mx-auto flex flex-col ${align}`}>
      {subHeading && (
        <p className="text-red-500 font-bold uppercase tracking-widest mb-2">
          {subHeading}
        </p>
      )}

      <h1
        className={`font-bold text-3xl md:text-5xl leading-snug ${headingWidth}`}
      >
        {heading}{" "}
        {highlight && <span className="text-green-400">{highlight}</span>}
      </h1>

      {description && (
        <p
          className={`text-gray-500 text-base md:text-xl my-8 font-medium leading-relaxed ${descriptionWidth}`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
