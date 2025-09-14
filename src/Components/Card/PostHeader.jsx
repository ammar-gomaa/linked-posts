import React from "react";

export default function PostHeader({ photo, name, date }) {
  return (
    <>
      <div className="flex">
        <img
          onError={(e) =>
            (e.target.src =
              "https://i0.wp.com/e-quester.com/wp-content/uploads/2021/11/placeholder-image-person-jpg.jpg?fit=820%2C678&ssl=1")
          }
          className=" rounded-full w-10 h-10 mr-3"
          src={photo}
          alt={name}
        />{" "}
        <div>
          <h3 className="text-md font-semibold ">{name}</h3>
          <p className="text-xs text-gray-500">
            {date.split(".", 1).join().replace("T", " ")}
          </p>
        </div>
      </div>
    </>
  );
}
