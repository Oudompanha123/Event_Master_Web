"use client";
import React from "react";
import { UpdateEventButton } from "@/features/event/manage";

export const EventDetail = ({ eventData,userRole }) => {
  const event = eventData;
  
  const formatDate = (dateString) => {
    const options: Intl.DateTimeFormatOptions = { day: "2-digit", month: "long", year: "numeric" };
    return new Date(dateString).toLocaleDateString("en-GB", options);
  };
  

  return (
    <div className="m-auto w-full rounded-3xl h-[50%] bg-white py-5 ">
      <div className="relative w-[96%] ml-[2%] h-56 sm:h-72 lg:h-96 rounded-2xl overflow-hidden bg-gray-100 mb-4">
        {event?.poster && (
          <>
            {/* blurred copy fills the empty space around the poster */}
            <div
              className="absolute inset-0 bg-cover bg-center scale-110 blur-2xl opacity-60"
              style={{ backgroundImage: `url(${event.poster})` }}
              aria-hidden="true"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={event.poster}
              alt={event?.eventName ?? "Event poster"}
              className="relative w-full h-full object-contain"
            />
          </>
        )}
        <span className={`absolute top-3 right-3 z-10 ${userRole == "ROLE_USER" ? "hidden" : ""}`}>
          <UpdateEventButton event={event} />
        </span>
      </div>

      <div className="flex justify-between px-5 mb-3">
        <div className="text-primary-text font-semibold text-2xl w-[70%] text-wrap">
          {event?.eventName}
        </div>
        <div className="flex justify-center items-center ">
  <span
    className={`inline-block rounded-full px-4 py-1 text-sm font-medium ${
      event?.isOpen ? "bg-blue-100 text-blue-700" : "bg-red-100 text-red-700"
    }`}
  >
    {event?.isOpen ? "Open" : "Closed"}
  </span>
</div>

      </div>
      <div className="ml-5 text-primary-text font-regular text-base w-[65%] ">
        {event?.description}
      </div>
      <p className="text-primary-text font-light ml-5 mt-5 w-[65%]">
        <span className="text-primary-text font-bold mr-2">Location:</span>
        {event?.address}
      </p>
      <button className="px-5 py-2 rounded-full bg-blue-200 text-[#215EE9] ml-5  mx-5  mt-5">
        {formatDate(event?.startDate)}
      </button>

    </div>
  );
};
