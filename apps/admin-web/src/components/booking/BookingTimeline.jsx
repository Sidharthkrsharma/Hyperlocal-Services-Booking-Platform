const BookingTimeline =
({
  timeline,
}) => {
  return (
    <div className="space-y-4">
      {timeline?.map(
        (
          item,
          index
        ) => (
          <div
            key={index}
            className="border-l-4 border-blue-500 pl-4"
          >
            <h3 className="font-bold">
              {item.title}
            </h3>

            <p>
              {
                item.description
              }
            </p>

            <small>
              {new Date(
                item.timestamp
              ).toLocaleString()}
            </small>
          </div>
        )
      )}
    </div>
  );
};

export default BookingTimeline;