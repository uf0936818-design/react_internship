function Notifications() {
  const notifications =
    JSON.parse(
      localStorage.getItem("notifications")
    ) || [];

  const clearNotifications = () => {
    localStorage.removeItem(
      "notifications"
    );

    window.location.reload();
  };

  return (
    <div>
      <h1 className="mb-4">
        Notifications
      </h1>

      <div className="card shadow border-0">

        <div className="card-body">

          <div className="d-flex justify-content-between mb-3">
            <h4>
              Notification History
            </h4>

            <button
              className="btn btn-danger btn-sm"
              onClick={
                clearNotifications
              }
            >
              Clear All
            </button>
          </div>

          {notifications.length === 0 ? (
            <p>
              No Notifications Found
            </p>
          ) : (
            <ul className="list-group">

              {notifications
                .slice()
                .reverse()
                .map(
                  (
                    notification,
                    index
                  ) => (
                    <li
                      key={index}
                      className="list-group-item"
                    >
                      🔔 {notification}
                    </li>
                  )
                )}

            </ul>
          )}

        </div>

      </div>
    </div>
  );
}

export default Notifications;